import { useState } from 'react'
import { Link, useLocation, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import { Form, Alert, Spinner } from 'react-bootstrap'
import { FaSignInAlt } from 'react-icons/fa'
import { toast } from 'react-toastify'
import { useAuth } from '../context/AuthContext'
import { traducirErrorFirebase } from '../utilidades/mensajesFirebase'
import { BotonPrincipal, Panel } from '../componentes/estilos/Estilizados'

function Login() {
  const { usuario, iniciarSesion } = useAuth()
  const ubicacion = useLocation()
  const [email, setEmail] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [error, setError] = useState(null)
  const [enviando, setEnviando] = useState(false)

  const destino = ubicacion.state?.desde || '/'

  if (usuario) {
    return <Navigate to={destino} replace />
  }

  const manejarEnvio = async (e) => {
    e.preventDefault()
    setError(null)

    if (email.trim() === '' || contrasena === '') {
      setError('Completá el email y la contraseña.')
      return
    }

    setEnviando(true)
    try {
      await iniciarSesion(email.trim(), contrasena)
      toast.success('¡Hola de nuevo!')
    } catch (err) {
      setError(traducirErrorFirebase(err.code))
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section className="seccion caja-autenticacion">
      <Helmet>
        <title>Ingresar · Raíz</title>
        <meta name="description" content="Ingresá a tu cuenta del vivero Raíz." />
      </Helmet>

      <h1 className="titulo-seccion">Ingresar</h1>

      <Panel>
        <Form onSubmit={manejarEnvio} noValidate>
          <Form.Group className="mb-3" controlId="login-email">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nombre@correo.com"
              autoComplete="email"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="login-contrasena">
            <Form.Label>Contraseña</Form.Label>
            <Form.Control
              type="password"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              autoComplete="current-password"
              required
            />
          </Form.Group>

          {error && <Alert variant="danger">{error}</Alert>}

          <BotonPrincipal type="submit" disabled={enviando} className="w-100">
            {enviando ? (
              <Spinner as="span" animation="border" size="sm" role="status" aria-label="Ingresando" />
            ) : (
              <>
                <FaSignInAlt /> Ingresar
              </>
            )}
          </BotonPrincipal>
        </Form>
      </Panel>

      <p className="mt-3">
        ¿No tenés cuenta? <Link to="/registro">Creá una</Link>
      </p>
    </section>
  )
}

export default Login
