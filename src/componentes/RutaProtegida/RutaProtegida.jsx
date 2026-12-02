import { Navigate, useLocation, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

function RutaProtegida({ children, soloAdmin }) {
  const { usuario, esAdmin } = useAuth()
  const ubicacion = useLocation()

  if (!usuario) {
    return <Navigate to="/login" state={{ desde: ubicacion.pathname }} replace />
  }

  if (soloAdmin && !esAdmin) {
    return (
      <section className="seccion texto-corto">
        <h1 className="titulo-seccion">Sección para administradores</h1>
        <p>Tu cuenta ({usuario.email}) no tiene permisos para entrar acá.</p>
        <Link to="/" className="btn btn-primary">Ir al inicio</Link>
      </section>
    )
  }

  return children
}

export default RutaProtegida
