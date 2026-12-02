import { Spinner } from 'react-bootstrap'

function Cargando({ texto = 'Cargando...' }) {
  return (
    <div className="cargando" role="status">
      <Spinner animation="border" className="cargando-spinner" />
      <p className="mb-0">{texto}</p>
    </div>
  )
}

export default Cargando
