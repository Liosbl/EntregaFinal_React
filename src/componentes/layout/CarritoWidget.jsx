import { Link } from 'react-router-dom'
import { FaShoppingBasket } from 'react-icons/fa'
import { useCarrito } from '../../context/CarritoContext'

function CarritoWidget() {
  const { obtenerCantidadTotal } = useCarrito()
  const cantidad = obtenerCantidadTotal()

  return (
    <Link to="/carrito" className="carrito-widget" aria-label={`Carrito, ${cantidad} productos`}>
      <FaShoppingBasket />
      {cantidad > 0 && <span className="carrito-widget-numero">{cantidad}</span>}
    </Link>
  )
}

export default CarritoWidget
