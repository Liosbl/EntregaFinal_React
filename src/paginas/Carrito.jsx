import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import { Form, Button, InputGroup } from 'react-bootstrap'
import { FaTrash, FaMinus, FaPlus, FaCheck, FaTicketAlt, FaTimes } from 'react-icons/fa'
import { toast } from 'react-toastify'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db, COLECCION_CUPONES } from '../firebase/config'
import { useCarrito } from '../context/CarritoContext'
import { formatearPrecio } from '../utilidades/formatearPrecio'
import { BotonPrincipal } from '../componentes/estilos/Estilizados'
import ModalConfirmacion from '../componentes/Gestion/ModalConfirmacion'

function Carrito() {
  const {
    carrito,
    cupon,
    cambiarCantidad,
    quitarDelCarrito,
    vaciarCarrito,
    obtenerSubtotal,
    obtenerDescuento,
    obtenerTotal,
    aplicarCupon,
    quitarCupon,
  } = useCarrito()
  const navigate = useNavigate()
  const [codigo, setCodigo] = useState('')
  const [buscandoCupon, setBuscandoCupon] = useState(false)
  const [mostrarModalVaciar, setMostrarModalVaciar] = useState(false)

  const manejarCupon = async (e) => {
    e.preventDefault()
    const codigoLimpio = codigo.trim().toUpperCase()
    if (codigoLimpio === '') {
      toast.warning('Escribí un código de cupón')
      return
    }

    setBuscandoCupon(true)
    try {
      const consulta = query(collection(db, COLECCION_CUPONES), where('codigo', '==', codigoLimpio))
      const respuesta = await getDocs(consulta)
      if (respuesta.empty) {
        toast.error(`El cupón ${codigoLimpio} no existe`)
      } else {
        const datos = respuesta.docs[0].data()
        if (datos.habilitado) {
          aplicarCupon({ codigo: datos.codigo, porcentaje: datos.porcentaje })
          toast.success(`Cupón ${datos.codigo} aplicado: ${datos.porcentaje}% de descuento`)
          setCodigo('')
        } else {
          toast.error(`El cupón ${datos.codigo} no está habilitado`)
        }
      }
    } catch {
      toast.error('No pudimos validar el cupón. Probá de nuevo.')
    } finally {
      setBuscandoCupon(false)
    }
  }

  const finalizarCompra = () => {
    toast.success('¡Gracias por tu compra! Te vamos a escribir para coordinar el envío.')
    vaciarCarrito()
    navigate('/')
  }

  const confirmarVaciado = () => {
    vaciarCarrito()
    setMostrarModalVaciar(false)
    toast.info('Vaciaste el carrito')
  }

  if (carrito.length === 0) {
    return (
      <section className="seccion texto-corto">
        <Helmet>
          <title>Tu carrito · Raíz</title>
        </Helmet>
        <h1 className="titulo-seccion">Tu carrito está vacío</h1>
        <p>Agregá plantas para continuar la compra.</p>
        <Link to="/productos" className="btn btn-warning rounded-pill">Elegir plantas</Link>
      </section>
    )
  }

  return (
    <section className="seccion">
      <Helmet>
        <title>Tu carrito · Raíz</title>
      </Helmet>

      <h1 className="titulo-seccion">Tu carrito</h1>

      <ul className="carrito-lista">
        {carrito.map((item) => (
          <li key={item.id} className="carrito-item">
            <img src={item.imagen} alt={item.nombre} className="carrito-img" />

            <div className="carrito-datos">
              <h3>{item.nombre}</h3>
              <p>{formatearPrecio(item.precio)} c/u</p>
            </div>

            <div className="contador">
              <button onClick={() => cambiarCantidad(item.id, -1)} aria-label={`Quitar una unidad de ${item.nombre}`}>
                <FaMinus />
              </button>
              <span>{item.cantidad}</span>
              <button
                onClick={() => cambiarCantidad(item.id, 1)}
                disabled={item.cantidad >= item.stock}
                aria-label={`Agregar una unidad de ${item.nombre}`}
              >
                <FaPlus />
              </button>
            </div>

            <p className="carrito-subtotal">{formatearPrecio(item.precio * item.cantidad)}</p>

            <button className="carrito-quitar" onClick={() => quitarDelCarrito(item.id)} aria-label={`Eliminar ${item.nombre} del carrito`}>
              <FaTrash /> Eliminar
            </button>
          </li>
        ))}
      </ul>

      <div className="carrito-resumen">
        <div className="carrito-cupon">
          {cupon ? (
            <p className="mb-0">
              <FaTicketAlt /> Cupón <strong>{cupon.codigo}</strong> ({cupon.porcentaje}%)
              <Button variant="link" size="sm" onClick={quitarCupon}>
                <FaTimes /> Quitar
              </Button>
            </p>
          ) : (
            <Form onSubmit={manejarCupon}>
              <Form.Label htmlFor="codigo-cupon">¿Tenés un cupón?</Form.Label>
              <InputGroup>
                <Form.Control
                  id="codigo-cupon"
                  value={codigo}
                  onChange={(e) => setCodigo(e.target.value)}
                  placeholder="Ej: PRIMAVERA10"
                />
                <Button type="submit" variant="outline-primary" disabled={buscandoCupon}>
                  {buscandoCupon ? 'Validando...' : 'Aplicar'}
                </Button>
              </InputGroup>
            </Form>
          )}
        </div>

        <dl className="carrito-totales">
          <div>
            <dt>Subtotal</dt>
            <dd>{formatearPrecio(obtenerSubtotal())}</dd>
          </div>
          {cupon && (
            <div>
              <dt>Descuento</dt>
              <dd>− {formatearPrecio(obtenerDescuento())}</dd>
            </div>
          )}
          <div className="carrito-total">
            <dt>Total</dt>
            <dd>{formatearPrecio(obtenerTotal())}</dd>
          </div>
        </dl>
      </div>

      <div className="carrito-botones">
        <Button variant="outline-danger" className="rounded-pill" onClick={() => setMostrarModalVaciar(true)}>
          <FaTrash /> Vaciar carrito
        </Button>
        <BotonPrincipal onClick={finalizarCompra}>
          <FaCheck /> Finalizar compra
        </BotonPrincipal>
      </div>

      <ModalConfirmacion
        mostrar={mostrarModalVaciar}
        titulo="Vaciar carrito"
        mensaje="Se van a quitar todas las plantas del carrito."
        textoConfirmar="Vaciar"
        alConfirmar={confirmarVaciado}
        alCancelar={() => setMostrarModalVaciar(false)}
      />
    </section>
  )
}

export default Carrito
