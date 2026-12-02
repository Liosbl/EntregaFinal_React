import { useState } from 'react'
import { Link, useNavigate, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import { Form, Alert, Spinner } from 'react-bootstrap'
import { FaUserPlus } from 'react-icons/fa'
import { toast } from 'react-toastify'
import { useAuth } from '../context/AuthContext'
import { traducirErrorFirebase } from '../utilidades/mensajesFirebase'
import { BotonPrincipal, Panel } from '../componentes/estilos/Estilizados'

function Registro() {
  const { usuario, registrar } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [repetirContrasena, setRepetirContrasena] = useState('')
  const [error, setError] = useState(null)
  const [enviando, setEnviando] = useState(false)

  if (usuario) {
    return <Navigate to="/perfil" replace />
  }

  const manejarEnvio = async (e) => {
    e.preventDefault()
    setError(null)

    if (email.trim() === '') {
      setError('Escribí tu email.')
      return
    }
    if (contrasena.length < 6) {
      setError('La contraseña tiene que tener al menos 6 caracteres.')
      return
    }
    if (contrasena !== repetirContrasena) {
      setError('Las contraseñas no coinciden.')
      return
    }

    setEnviando(true)
    try {
      await registrar(email.trim(), contrasena)
      toast.success('¡Tu cuenta está lista!')
      navigate('/')
    } catch (err) {
      setError(traducirErrorFirebase(err.code))
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section className="seccion caja-autenticacion">
      <Helmet>
        <title>Crear cuenta · Raíz</title>
        <meta name="description" content="Creá tu cuenta en el vivero Raíz." />
      </Helmet>

      <h1 className="titulo-seccion">Crear cuenta</h1>

      <Panel>
        <Form onSubmit={manejarEnvio} noValidate>
          <Form.Group className="mb-3" controlId="registro-email">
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

          <Form.Group className="mb-3" controlId="registro-contrasena">
            <Form.Label>Contraseña</Form.Label>
            <Form.Control
              type="password"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              autoComplete="new-password"
              required
            />
            <Form.Text>Mínimo 6 caracteres.</Form.Text>
          </Form.Group>

          <Form.Group className="mb-3" controlId="registro-repetir">
            <Form.Label>Repetí la contraseña</Form.Label>
            <Form.Control
              type="password"
              value={repetirContrasena}
              onChange={(e) => setRepetirContrasena(e.target.value)}
              autoComplete="new-password"
              required
            />
          </Form.Group>

          {error && <Alert variant="danger">{error}</Alert>}

          <BotonPrincipal type="submit" disabled={enviando} className="w-100">
            {enviando ? (
              <Spinner as="span" animation="border" size="sm" role="status" aria-label="Creando cuenta" />
            ) : (
              <>
                <FaUserPlus /> Crear cuenta
              </>
            )}
          </BotonPrincipal>
        </Form>
      </Panel>

      <p className="mt-3">
        ¿Ya tenés cuenta? <Link to="/login">Ingresá</Link>
      </p>
    </section>
  )
}

export default Registro
