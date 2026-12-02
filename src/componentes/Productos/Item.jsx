import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card } from 'react-bootstrap'
import { FaCartPlus } from 'react-icons/fa'
import { toast } from 'react-toastify'
import { useCarrito } from '../../context/CarritoContext'
import { formatearPrecio } from '../../utilidades/formatearPrecio'
import Contador from './Contador'
import styles from './Item.module.css'

function Item({ producto }) {
  const { agregarAlCarrito, obtenerCantidadActual } = useCarrito()
  const [cantidad, setCantidad] = useState(1)

  const enCarrito = obtenerCantidadActual(producto.id)
  const disponible = producto.stock - enCarrito

  const manejarAgregar = () => {
    agregarAlCarrito(producto, cantidad)
    toast.success(`Agregaste ${cantidad} × ${producto.nombre} al carrito`)
    setCantidad(1)
  }

  return (
    <Card className={styles.tarjeta}>
      <Link to={`/producto/${producto.id}`} className={styles.enlace}>
        <div className={styles.contenedorImagen}>
          {producto.oferta && <span className={styles.etiquetaOferta}>Oferta</span>}
          <Card.Img src={producto.imagen} alt={producto.nombre} className={styles.imagen} />
        </div>
        <Card.Title as="h3" className={styles.nombre}>{producto.nombre}</Card.Title>
      </Link>

      <Card.Body className="d-flex flex-column p-0 pt-1 gap-1">
        <p className={styles.categoria}>{producto.categoria}</p>
        <p className={styles.precio}>{formatearPrecio(producto.precio)}</p>
        <p className={styles.stock}>
          {disponible > 0 ? `${disponible} disponibles` : 'Sin stock disponible'}
          {enCarrito > 0 && ` · ${enCarrito} en tu carrito`}
        </p>

        {disponible > 0 && (
          <Contador cantidad={cantidad} setCantidad={setCantidad} maximo={disponible} />
        )}

        <div className={styles.acciones}>
          <button
            className={styles.botonAgregar}
            onClick={manejarAgregar}
            disabled={disponible <= 0}
          >
            <FaCartPlus /> Agregar
          </button>
        </div>
      </Card.Body>
    </Card>
  )
}

export default Item
