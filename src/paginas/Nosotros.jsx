import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet'
import { Alert } from 'react-bootstrap'
import { collection, getDocs } from 'firebase/firestore'
import { db, COLECCION_EQUIPO } from '../firebase/config'
import TarjetaEquipo from '../componentes/Equipo/TarjetaEquipo'
import Cargando from '../componentes/Cargando/Cargando'

function Nosotros() {
  const [equipo, setEquipo] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getDocs(collection(db, COLECCION_EQUIPO))
      .then((respuesta) => {
        const lista = respuesta.docs.map((documento) => ({ ...documento.data(), id: documento.id }))
        lista.sort((a, b) => a.orden - b.orden)
        setEquipo(lista)
      })
      .catch(() => setError('No pudimos cargar el equipo. Revisá tu conexión y recargá la página.'))
      .finally(() => setCargando(false))
  }, [])

  return (
    <section className="seccion">
      <Helmet>
        <title>Nosotros · Raíz</title>
        <meta name="description" content="Conocé al equipo que cuida las plantas del vivero Raíz." />
      </Helmet>

      <h1 className="titulo-seccion">Nosotros</h1>
      <p>
        Somos un vivero de Buenos Aires. Cultivamos cada planta y la enviamos con una guía de
        cuidados. Este es el equipo que está detrás.
      </p>

      {cargando && <Cargando texto="Cargando equipo..." />}

      {error && <Alert variant="danger">{error}</Alert>}

      {!cargando && !error && equipo.length === 0 && (
        <Alert variant="light">Todavía no hay integrantes cargados en el equipo.</Alert>
      )}

      {!cargando && !error && equipo.length > 0 && (
        <div className="equipo-lista">
          {equipo.map((persona) => (
            <TarjetaEquipo
              key={persona.id}
              nombre={persona.nombre}
              email={persona.email}
              puesto={persona.puesto}
              foto={persona.foto}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default Nosotros
