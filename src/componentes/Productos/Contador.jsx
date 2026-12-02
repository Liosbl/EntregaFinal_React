import { FaMinus, FaPlus } from 'react-icons/fa'

function Contador({ cantidad, setCantidad, maximo }) {
  const restar = () => {
    if (cantidad > 1) setCantidad(cantidad - 1)
  }

  const sumar = () => {
    if (cantidad < maximo) setCantidad(cantidad + 1)
  }

  return (
    <div className="contador">
      <button type="button" onClick={restar} disabled={cantidad <= 1} aria-label="Restar una unidad">
        <FaMinus />
      </button>
      <span aria-live="polite">{cantidad}</span>
      <button type="button" onClick={sumar} disabled={cantidad >= maximo} aria-label="Sumar una unidad">
        <FaPlus />
      </button>
    </div>
  )
}

export default Contador
