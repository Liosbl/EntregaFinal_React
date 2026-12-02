import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet'

function NoEncontrada() {
  return (
    <section className="seccion texto-corto">
      <Helmet>
        <title>Página no encontrada · Raíz</title>
      </Helmet>
      <h1 className="titulo-seccion">Esta página no existe</h1>
      <p>Revisá la dirección o volvé al inicio.</p>
      <Link to="/" className="btn btn-primary rounded-pill">Ir al inicio</Link>
    </section>
  )
}

export default NoEncontrada
