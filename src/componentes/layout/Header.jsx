import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Navbar, Nav, Container } from 'react-bootstrap'
import { FaUserCircle, FaSignInAlt, FaSignOutAlt, FaTools, FaTicketAlt } from 'react-icons/fa'
import { toast } from 'react-toastify'
import { useAuth } from '../../context/AuthContext'
import CarritoWidget from './CarritoWidget'

function Header() {
  const { usuario, esAdmin, cerrarSesion } = useAuth()
  const navigate = useNavigate()

  const manejarCierreSesion = async () => {
    await cerrarSesion()
    toast.info('Cerraste sesión')
    navigate('/')
  }

  return (
    <Navbar expand="lg" variant="dark" className="barra" collapseOnSelect>
      <Container>
        <Navbar.Brand as={Link} to="/" className="logo">
          <img src="/img/productos/monstera.svg" alt="" className="logo-img" />
          <span>Raíz</span>
        </Navbar.Brand>

        <div className="d-flex align-items-center gap-2 order-lg-last">
          <CarritoWidget />
          <Navbar.Toggle aria-controls="menu-principal" />
        </div>

        <Navbar.Collapse id="menu-principal">
          <Nav className="me-auto nav-principal">
            <Nav.Link as={NavLink} to="/" end>Inicio</Nav.Link>
            <Nav.Link as={NavLink} to="/productos">Plantas</Nav.Link>
            <Nav.Link as={NavLink} to="/nosotros">Nosotros</Nav.Link>
            <Nav.Link as={NavLink} to="/contacto">Contacto</Nav.Link>
            {usuario && (
              <Nav.Link as={NavLink} to="/gestion">
                <FaTools /> Gestión de productos
              </Nav.Link>
            )}
            {esAdmin && (
              <Nav.Link as={NavLink} to="/cupones">
                <FaTicketAlt /> Cupones
              </Nav.Link>
            )}
          </Nav>

          <Nav className="nav-principal">
            {usuario ? (
              <>
                <Nav.Link as={NavLink} to="/perfil">
                  <FaUserCircle /> Mi perfil
                </Nav.Link>
                <Nav.Link as="button" onClick={manejarCierreSesion} className="boton-link">
                  <FaSignOutAlt /> Salir
                </Nav.Link>
              </>
            ) : (
              <Nav.Link as={NavLink} to="/login">
                <FaSignInAlt /> Ingresar
              </Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Header
