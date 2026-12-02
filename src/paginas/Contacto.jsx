import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import { FaEnvelope, FaWhatsapp, FaMapMarkerAlt } from 'react-icons/fa'

function Contacto() {
  return (
    <section className="seccion texto-corto">
      <Helmet>
        <title>Contacto · Raíz</title>
        <meta name="description" content="Escribinos para consultas sobre plantas, cuidados y envíos." />
      </Helmet>

      <h1 className="titulo-seccion">Contacto</h1>
      <p>¿Dudas sobre qué planta elegir o cómo cuidarla? Escribinos.</p>
      <ul className="lista-contacto">
        <li><FaEnvelope /> hola@raizvivero.com</li>
        <li><FaWhatsapp /> +54 9 11 5555-0000</li>
        <li><FaMapMarkerAlt /> Av. Siempreverde 1234, Buenos Aires</li>
      </ul>
      <p>
        Conocé al equipo en la sección <Link to="/nosotros">Nosotros</Link>.
      </p>
    </section>
  )
}

export default Contacto
