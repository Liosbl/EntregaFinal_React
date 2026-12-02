import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet'
import { Row, Col, Form, Alert, Spinner } from 'react-bootstrap'
import { collection, getDocs, addDoc, deleteDoc, updateDoc, doc } from 'firebase/firestore'
import { FaPlus, FaTrash, FaTicketAlt } from 'react-icons/fa'
import { toast } from 'react-toastify'
import { db, COLECCION_CUPONES } from '../firebase/config'
import ModalConfirmacion from '../componentes/Gestion/ModalConfirmacion'
import Cargando from '../componentes/Cargando/Cargando'
import {
  BotonPrincipal,
  BotonEditar,
  BotonEliminar,
  ItemGestion,
  InfoGestion,
  Panel,
} from '../componentes/estilos/Estilizados'

function Cupones() {
  const [cupones, setCupones] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  const [codigo, setCodigo] = useState('')
  const [porcentaje, setPorcentaje] = useState('')
  const [habilitado, setHabilitado] = useState(true)
  const [errores, setErrores] = useState({})
  const [guardando, setGuardando] = useState(false)

  const [cuponAEliminar, setCuponAEliminar] = useState(null)
  const [eliminando, setEliminando] = useState(false)

  useEffect(() => {
    getDocs(collection(db, COLECCION_CUPONES))
      .then((respuesta) => {
        setCupones(respuesta.docs.map((documento) => ({ ...documento.data(), id: documento.id })))
      })
      .catch(() => setError('No pudimos leer los cupones. Revisá tu conexión y las reglas de Firestore.'))
      .finally(() => setCargando(false))
  }, [])

  const validar = (codigoLimpio) => {
    const nuevosErrores = {}
    const numero = Number(porcentaje)

    if (codigoLimpio === '') {
      nuevosErrores.codigo = 'Escribí un código.'
    } else if (!/^[A-Z0-9]+$/.test(codigoLimpio)) {
      nuevosErrores.codigo = 'Usá solo letras y números, sin espacios.'
    } else if (cupones.some((cupon) => cupon.codigo === codigoLimpio)) {
      nuevosErrores.codigo = 'Ya existe un cupón con ese código.'
    }

    if (porcentaje === '' || !Number.isInteger(numero) || numero < 1 || numero > 90) {
      nuevosErrores.porcentaje = 'El descuento tiene que ser un número entero entre 1 y 90.'
    }

    setErrores(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }

  const manejarEnvio = async (e) => {
    e.preventDefault()
    const codigoLimpio = codigo.trim().toUpperCase()
    if (!validar(codigoLimpio)) return

    setGuardando(true)
    try {
      const nuevoCupon = {
        codigo: codigoLimpio,
        porcentaje: Number(porcentaje),
        habilitado: habilitado,
        fechaAlta: new Date().toISOString(),
      }
      const referencia = await addDoc(collection(db, COLECCION_CUPONES), nuevoCupon)
      setCupones([...cupones, { ...nuevoCupon, id: referencia.id }])
      toast.success(`Creaste el cupón ${codigoLimpio}`)
      setCodigo('')
      setPorcentaje('')
      setHabilitado(true)
    } catch {
      toast.error('No se pudo crear el cupón. Probá de nuevo.')
    } finally {
      setGuardando(false)
    }
  }

  const cambiarEstado = async (cupon) => {
    const nuevoEstado = !cupon.habilitado
    try {
      await updateDoc(doc(db, COLECCION_CUPONES, cupon.id), { habilitado: nuevoEstado })

      const cuponesActualizados = cupones.map((item) => {
        if (item.id === cupon.id) {
          return { ...item, habilitado: nuevoEstado }
        }
        return item
      })
      setCupones(cuponesActualizados)

      if (nuevoEstado) {
        toast.success(`Habilitaste el cupón ${cupon.codigo}`)
      } else {
        toast.info(`Deshabilitaste el cupón ${cupon.codigo}`)
      }
    } catch {
      toast.error('No se pudo cambiar el estado del cupón.')
    }
  }

  const confirmarEliminacion = async () => {
    setEliminando(true)
    try {
      await deleteDoc(doc(db, COLECCION_CUPONES, cuponAEliminar.id))
      setCupones(cupones.filter((cupon) => cupon.id !== cuponAEliminar.id))
      toast.success(`Eliminaste el cupón ${cuponAEliminar.codigo}`)
      setCuponAEliminar(null)
    } catch {
      toast.error('No se pudo eliminar el cupón. Probá de nuevo.')
    } finally {
      setEliminando(false)
    }
  }

  return (
    <section className="seccion">
      <Helmet>
        <title>Cupones de descuento · Raíz</title>
      </Helmet>

      <h1 className="titulo-seccion">Cupones de descuento</h1>

      <Row className="g-4">
        <Col xs={12} lg={5}>
          <Panel>
            <h2 className="fs-4 mb-3">Crear cupón</h2>
            <Form onSubmit={manejarEnvio} noValidate>
              <Form.Group className="mb-3" controlId="cupon-codigo">
                <Form.Label>Código</Form.Label>
                <Form.Control
                  value={codigo}
                  onChange={(e) => setCodigo(e.target.value)}
                  placeholder="Ej: PRIMAVERA10"
                  isInvalid={!!errores.codigo}
                />
                <Form.Control.Feedback type="invalid">{errores.codigo}</Form.Control.Feedback>
                <Form.Text>Se guarda en mayúsculas. Los clientes lo escriben en el carrito.</Form.Text>
              </Form.Group>

              <Form.Group className="mb-3" controlId="cupon-porcentaje">
                <Form.Label>Descuento (%)</Form.Label>
                <Form.Control
                  type="number"
                  min="1"
                  max="90"
                  value={porcentaje}
                  onChange={(e) => setPorcentaje(e.target.value)}
                  placeholder="Ej: 10"
                  isInvalid={!!errores.porcentaje}
                />
                <Form.Control.Feedback type="invalid">{errores.porcentaje}</Form.Control.Feedback>
              </Form.Group>

              <Form.Check
                className="mb-3"
                type="switch"
                id="cupon-habilitado"
                label="Habilitado (se puede usar en el carrito)"
                checked={habilitado}
                onChange={(e) => setHabilitado(e.target.checked)}
              />

              <BotonPrincipal type="submit" disabled={guardando}>
                {guardando ? (
                  <Spinner as="span" animation="border" size="sm" role="status" aria-label="Guardando" />
                ) : (
                  <>
                    <FaPlus /> Crear cupón
                  </>
                )}
              </BotonPrincipal>
            </Form>
          </Panel>
        </Col>

        <Col xs={12} lg={7}>
          <h2 className="fs-4 mb-3">Cupones cargados ({cupones.length})</h2>

          {cargando && <Cargando texto="Cargando cupones..." />}
          {error && <Alert variant="danger">{error}</Alert>}

          {!cargando && !error && cupones.length === 0 && (
            <Alert variant="light">Todavía no hay cupones. Creá el primero con el formulario.</Alert>
          )}

          {!cargando && !error && cupones.length > 0 && (
            <ul className="lista-gestion">
              {cupones.map((cupon) => (
                <ItemGestion key={cupon.id}>
                  <FaTicketAlt className="icono-cupon" />
                  <InfoGestion>
                    <strong>{cupon.codigo}</strong>
                    <span>{cupon.porcentaje}% de descuento</span>
                    {cupon.habilitado ? (
                      <span className="d-block text-success">Habilitado</span>
                    ) : (
                      <span className="d-block text-danger">Deshabilitado</span>
                    )}
                  </InfoGestion>
                  <BotonEditar onClick={() => cambiarEstado(cupon)}>
                    {cupon.habilitado ? 'Deshabilitar' : 'Habilitar'}
                  </BotonEditar>
                  <BotonEliminar onClick={() => setCuponAEliminar(cupon)}>
                    <FaTrash /> Eliminar
                  </BotonEliminar>
                </ItemGestion>
              ))}
            </ul>
          )}
        </Col>
      </Row>

      <ModalConfirmacion
        mostrar={!!cuponAEliminar}
        titulo="Eliminar cupón"
        mensaje={`¿Seguro que querés eliminar el cupón ${cuponAEliminar?.codigo}?`}
        procesando={eliminando}
        alConfirmar={confirmarEliminacion}
        alCancelar={() => setCuponAEliminar(null)}
      />
    </section>
  )
}

export default Cupones
