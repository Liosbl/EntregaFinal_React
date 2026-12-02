import { createContext, useContext, useEffect, useState } from 'react'
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { auth, db, COLECCION_USUARIOS } from '../firebase/config'
import Cargando from '../componentes/Cargando/Cargando'

export const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null)
  const [cargando, setCargando] = useState(true)

  const registrar = async (email, contrasena) => {
    const credencial = await createUserWithEmailAndPassword(auth, email, contrasena)
    await setDoc(doc(db, COLECCION_USUARIOS, credencial.user.uid), {
      email: email,
      rol: 'usuario',
      fechaAlta: new Date().toISOString(),
    })
    return credencial
  }

  const iniciarSesion = (email, contrasena) => {
    return signInWithEmailAndPassword(auth, email, contrasena)
  }

  const cerrarSesion = () => {
    return signOut(auth)
  }

  useEffect(() => {
    const dejarDeEscuchar = onAuthStateChanged(auth, async (usuarioFirebase) => {
      if (usuarioFirebase) {
        let rol = 'usuario'
        try {
          const documento = await getDoc(doc(db, COLECCION_USUARIOS, usuarioFirebase.uid))
          if (documento.exists() && documento.data().rol === 'admin') {
            rol = 'admin'
          }
        } catch (error) {
          console.log('No se pudo leer el rol del usuario', error)
        }

        setUsuario({
          uid: usuarioFirebase.uid,
          email: usuarioFirebase.email,
          rol: rol,
          fechaAlta: usuarioFirebase.metadata.creationTime,
          ultimoIngreso: usuarioFirebase.metadata.lastSignInTime,
        })
      } else {
        setUsuario(null)
      }
      setCargando(false)
    })

    return () => dejarDeEscuchar()
  }, [])

  const esAdmin = usuario?.rol === 'admin'

  return (
    <AuthContext.Provider value={{ usuario, esAdmin, registrar, iniciarSesion, cerrarSesion }}>
      {cargando ? <Cargando texto="Preparando el vivero..." /> : children}
    </AuthContext.Provider>
  )
}
