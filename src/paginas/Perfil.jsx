import { useNavigate, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import { FaSignOutAlt, FaShoppingBasket, FaTools } from 'react-icons/fa'
import { toast } from 'react-toastify'
import { useAuth } from '../context/AuthContext'
import { useCarrito } from '../context/CarritoContext'
import { BotonEliminar, Panel } from '../componentes/estilos/Estilizados'

function Perfil() {
  const { usuario, esAdmin, cerrarSesion } = useAuth()
  const { obtenerCantidadTotal } = useCarrito()
  const navigate = useNavigate()

  const manejarCierreSesion = async () => {
    await cerrarSesion()
    toast.info('Cerraste sesión')
    navigate('/')
  }

  const formatearFecha = (texto) =>
    texto ? new Date(texto).toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' }) : '—'

  return (
    <section className="seccion texto-corto">
      <Helmet>
        <title>Mi perfil · Raíz</title>
      </Helmet>

      <h1 className="titulo-seccion">¡Hola de nuevo, {usuario.email}!</h1>

      <Panel>
        <dl className="perfil-datos">
          <div>
            <dt>Email</dt>
            <dd>{usuario.email}</dd>
          </div>
          <div>
            <dt>Tipo de cuenta</dt>
            <dd>{esAdmin ? 'Administrador' : 'Cliente'}</dd>
          </div>
          <div>
            <dt>Cuenta creada</dt>
            <dd>{formatearFecha(usuario.fechaAlta)}</dd>
          </div>
          <div>
            <dt>Último ingreso</dt>
            <dd>{formatearFecha(usuario.ultimoIngreso)}</dd>
          </div>
        </dl>

        <div className="d-flex flex-wrap gap-2 mt-3">
          <Link to="/carrito" className="btn btn-outline-primary rounded-pill">
            <FaShoppingBasket /> Ver carrito ({obtenerCantidadTotal()})
          </Link>
          <Link to="/gestion" className="btn btn-outline-primary rounded-pill">
            <FaTools /> Gestión de productos
          </Link>
          <BotonEliminar onClick={manejarCierreSesion}>
            <FaSignOutAlt /> Cerrar sesión
          </BotonEliminar>
        </div>
      </Panel>
    </section>
  )
}

export default Perfil
