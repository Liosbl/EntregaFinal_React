import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import { Row, Col, Alert } from 'react-bootstrap'
import { doc, getDoc } from 'firebase/firestore'
import { FaArrowLeft, FaCartPlus, FaSun, FaTint, FaBoxOpen } from 'react-icons/fa'
import { toast } from 'react-toastify'
import { db, COLECCION_PRODUCTOS } from '../firebase/config'
import { useCarrito } from '../context/CarritoContext'
import { formatearPrecio } from '../utilidades/formatearPrecio'
import Contador from '../componentes/Productos/Contador'
import Cargando from '../componentes/Cargando/Cargando'
import { BotonPrincipal } from '../componentes/estilos/Estilizados'

function DetalleProducto() {
  const { id } = useParams()
  const { agregarAlCarrito, obtenerCantidadActual } = useCarrito()
  const [producto, setProducto] = useState(null)
  const [cantidad, setCantidad] = useState(1)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setCargando(true)
    setError(null)

    const documentoRef = doc(db, COLECCION_PRODUCTOS, id)
    getDoc(documentoRef)
      .then((respuesta) => {
        if (respuesta.exists()) {
          setProducto({ ...respuesta.data(), id: respuesta.id })
        } else {
          setError('Esta planta no existe o ya no está en el catálogo.')
        }
      })
      .catch(() => setError('No pudimos cargar la planta. Revisá tu conexión y recargá la página.'))
      .finally(() => setCargando(false))
  }, [id])

  if (cargando) return <Cargando texto="Cargando planta..." />

  if (error) {
    return (
      <>
        <Alert variant="danger">{error}</Alert>
        <Link to="/productos">Volver al catálogo</Link>
      </>
    )
  }

  const enCarrito = obtenerCantidadActual(producto.id)
  const disponible = producto.stock - enCarrito

  const manejarAgregar = () => {
    agregarAlCarrito(producto, cantidad)
    toast.success(`Agregaste ${cantidad} × ${producto.nombre} al carrito`)
    setCantidad(1)
  }

  return (
    <section className="detalle">
      <Helmet>
        <title>{`${producto.nombre} · Raíz`}</title>
        <meta name="description" content={`${producto.nombre}: ${producto.descripcion || 'planta del vivero Raíz'}`} />
      </Helmet>

      <Link to="/productos" className="volver">
        <FaArrowLeft /> Volver al catálogo
      </Link>

      <Row className="g-4 g-lg-5">
        <Col xs={12} md={5}>
          <img src={producto.imagen} alt={producto.nombre} className="detalle-img" />
        </Col>

        <Col xs={12} md={7}>
          <p className="detalle-categoria">{producto.categoria}</p>
          <h1 className="detalle-nombre">{producto.nombre}</h1>
          <p className="detalle-precio">{formatearPrecio(producto.precio)}</p>
          {producto.descripcion && <p>{producto.descripcion}</p>}

          <dl className="detalle-cuidados">
            <div>
              <dt><FaSun /> Luz</dt>
              <dd>{producto.luz || 'Consultanos'}</dd>
            </div>
            <div>
              <dt><FaTint /> Riego</dt>
              <dd>{producto.riego || 'Consultanos'}</dd>
            </div>
            <div>
              <dt><FaBoxOpen /> Stock</dt>
              <dd>{disponible > 0 ? `${disponible} disponibles` : 'Sin stock'}</dd>
            </div>
          </dl>

          {disponible > 0 ? (
            <div className="detalle-compra">
              <Contador cantidad={cantidad} setCantidad={setCantidad} maximo={disponible} />
              <BotonPrincipal onClick={manejarAgregar}>
                <FaCartPlus /> Agregar al carrito
              </BotonPrincipal>
            </div>
          ) : (
            <Alert variant="warning" className="mt-3">
              {enCarrito > 0
                ? 'Ya tenés en el carrito todas las unidades disponibles.'
                : 'Esta planta no tiene stock por ahora.'}
            </Alert>
          )}
        </Col>
      </Row>
    </section>
  )
}

export default DetalleProducto
