import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import { Row, Col, Alert, Button, Spinner } from 'react-bootstrap'
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore'
import { FaEdit, FaTrash, FaSeedling } from 'react-icons/fa'
import { toast } from 'react-toastify'
import { db, COLECCION_PRODUCTOS } from '../firebase/config'
import { formatearPrecio } from '../utilidades/formatearPrecio'
import FormularioProducto from '../componentes/Gestion/FormularioProducto'
import ModalConfirmacion from '../componentes/Gestion/ModalConfirmacion'
import Cargando from '../componentes/Cargando/Cargando'
import {
  BotonEditar,
  BotonEliminar,
  ItemGestion,
  InfoGestion,
  MiniaturaGestion,
} from '../componentes/estilos/Estilizados'

const estadoInicialForm = {
  nombre: '',
  precio: '',
  stock: '',
  categoria: '',
  descripcion: '',
  luz: '',
  riego: '',
  imagen: '',
  oferta: false,
}

function Gestion() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  const [datosForm, setDatosForm] = useState(estadoInicialForm)
  const [errores, setErrores] = useState({})
  const [guardando, setGuardando] = useState(false)
  const [productoAEditar, setProductoAEditar] = useState(null)

  const [productoAEliminar, setProductoAEliminar] = useState(null)
  const [eliminando, setEliminando] = useState(false)
  const [cargandoPlantas, setCargandoPlantas] = useState(false)

  const refFormulario = useRef(null)

  const obtenerProductos = async () => {
    setError(null)
    try {
      const respuesta = await getDocs(collection(db, COLECCION_PRODUCTOS))
      setProductos(respuesta.docs.map((documento) => ({ ...documento.data(), id: documento.id })))
    } catch {
      setError('No pudimos leer los productos de Firebase. Revisá tu conexión y las reglas de Firestore.')
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    obtenerProductos()
  }, [])

  const manejarCambio = (e) => {
    const { name, value, type, checked } = e.target
    setDatosForm({ ...datosForm, [name]: type === 'checkbox' ? checked : value })
  }

  const validarFormulario = () => {
    const nuevosErrores = {}
    const precio = Number(datosForm.precio)
    const stock = Number(datosForm.stock)

    if (datosForm.nombre.trim() === '') {
      nuevosErrores.nombre = 'El nombre es obligatorio.'
    }
    if (datosForm.precio === '' || isNaN(precio) || precio <= 0) {
      nuevosErrores.precio = 'El precio tiene que ser un número mayor a cero.'
    }
    if (datosForm.stock === '' || !Number.isInteger(stock) || stock < 0) {
      nuevosErrores.stock = 'El stock tiene que ser un número entero, 0 o mayor.'
    }
    if (datosForm.categoria === '') {
      nuevosErrores.categoria = 'Elegí una categoría.'
    }
    if (datosForm.imagen.trim() === '') {
      nuevosErrores.imagen = 'La URL de la imagen es obligatoria.'
    }

    setErrores(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }

  const limpiarFormulario = () => {
    setProductoAEditar(null)
    setDatosForm(estadoInicialForm)
    setErrores({})
  }

  const manejarEnvio = async (e) => {
    e.preventDefault()

    if (!validarFormulario()) {
      toast.error('Revisá los campos marcados en rojo')
      return
    }

    setGuardando(true)
    try {
      const productoFinal = {
        nombre: datosForm.nombre.trim(),
        precio: Number(datosForm.precio),
        stock: Number(datosForm.stock),
        categoria: datosForm.categoria,
        descripcion: datosForm.descripcion.trim(),
        luz: datosForm.luz.trim(),
        riego: datosForm.riego.trim(),
        imagen: datosForm.imagen.trim(),
        oferta: datosForm.oferta,
      }

      if (productoAEditar) {
        await updateDoc(doc(db, COLECCION_PRODUCTOS, productoAEditar.id), productoFinal)
        toast.success(`Actualizaste "${productoFinal.nombre}"`)
      } else {
        await addDoc(collection(db, COLECCION_PRODUCTOS), productoFinal)
        toast.success(`Guardaste "${productoFinal.nombre}"`)
      }

      limpiarFormulario()
      await obtenerProductos()
    } catch {
      toast.error('No se pudo guardar la planta. Probá de nuevo.')
    } finally {
      setGuardando(false)
    }
  }

  const manejarEditar = (producto) => {
    setProductoAEditar(producto)
    setDatosForm({
      ...estadoInicialForm,
      ...producto,
      precio: String(producto.precio),
      stock: String(producto.stock),
      oferta: producto.oferta === true,
    })
    setErrores({})
    refFormulario.current.scrollIntoView({ behavior: 'smooth' })
  }

  const confirmarEliminacion = async () => {
    setEliminando(true)
    try {
      await deleteDoc(doc(db, COLECCION_PRODUCTOS, productoAEliminar.id))
      setProductos(productos.filter((producto) => producto.id !== productoAEliminar.id))
      if (productoAEditar && productoAEditar.id === productoAEliminar.id) {
        limpiarFormulario()
      }
      toast.success(`Eliminaste "${productoAEliminar.nombre}"`)
      setProductoAEliminar(null)
    } catch {
      toast.error('No se pudo eliminar la planta. Probá de nuevo.')
    } finally {
      setEliminando(false)
    }
  }

  const cargarPlantasIniciales = async () => {
    setCargandoPlantas(true)
    try {
      const respuestaPlantas = await fetch('/productos.json')
      const plantas = await respuestaPlantas.json()
      const nombresExistentes = productos.map((producto) => producto.nombre.toLowerCase())

      let cargadas = 0
      for (const planta of plantas) {
        if (!nombresExistentes.includes(planta.nombre.toLowerCase())) {
          await addDoc(collection(db, COLECCION_PRODUCTOS), planta)
          cargadas++
        }
      }

      if (cargadas > 0) {
        toast.success(`Se cargaron ${cargadas} plantas en Firebase`)
      } else {
        toast.info('Las plantas del archivo ya estaban cargadas')
      }
      await obtenerProductos()
    } catch {
      toast.error('No se pudieron cargar las plantas iniciales')
    } finally {
      setCargandoPlantas(false)
    }
  }

  return (
    <section className="seccion">
      <Helmet>
        <title>Gestión de productos · Raíz</title>
      </Helmet>

      <h1 className="titulo-seccion">Gestión de productos</h1>

      <Row className="g-4">
        <Col xs={12} lg={5} ref={refFormulario}>
          <FormularioProducto
            datosForm={datosForm}
            errores={errores}
            manejarCambio={manejarCambio}
            manejarEnvio={manejarEnvio}
            cancelarEdicion={limpiarFormulario}
            modoEdicion={productoAEditar !== null}
            guardando={guardando}
          />
        </Col>

        <Col xs={12} lg={7}>
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
            <h2 className="fs-4 mb-0">Lista de productos ({productos.length})</h2>
            <Button variant="outline-primary" size="sm" onClick={cargarPlantasIniciales} disabled={cargandoPlantas}>
              {cargandoPlantas ? (
                <Spinner as="span" animation="border" size="sm" />
              ) : (
                <>
                  <FaSeedling /> Cargar plantas iniciales
                </>
              )}
            </Button>
          </div>

          {cargando && <Cargando texto="Cargando productos..." />}

          {error && <Alert variant="danger">{error}</Alert>}

          {!cargando && !error && productos.length === 0 && (
            <Alert variant="light">
              No hay plantas todavía. Agregá una con el formulario o usá “Cargar plantas iniciales”.
            </Alert>
          )}

          {!cargando && !error && productos.length > 0 && (
            <ul className="lista-gestion">
              {productos.map((producto) => (
                <ItemGestion key={producto.id}>
                  <MiniaturaGestion src={producto.imagen} alt="" />
                  <InfoGestion>
                    <strong>
                      <Link to={`/producto/${producto.id}`}>{producto.nombre}</Link>
                      {producto.oferta && <span className="etiqueta-oferta">Oferta</span>}
                    </strong>
                    <span>
                      {producto.categoria} · {formatearPrecio(producto.precio)} · Stock: {producto.stock}
                    </span>
                  </InfoGestion>
                  <div className="d-flex gap-2">
                    <BotonEditar onClick={() => manejarEditar(producto)}>
                      <FaEdit /> Editar
                    </BotonEditar>
                    <BotonEliminar onClick={() => setProductoAEliminar(producto)}>
                      <FaTrash /> Eliminar
                    </BotonEliminar>
                  </div>
                </ItemGestion>
              ))}
            </ul>
          )}
        </Col>
      </Row>

      <ModalConfirmacion
        mostrar={productoAEliminar !== null}
        titulo="Eliminar planta"
        mensaje={`¿Seguro que querés eliminar "${productoAEliminar?.nombre}"? Esta acción no se puede deshacer.`}
        procesando={eliminando}
        alConfirmar={confirmarEliminacion}
        alCancelar={() => setProductoAEliminar(null)}
      />
    </section>
  )
}

export default Gestion
