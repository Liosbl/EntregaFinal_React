import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_CLAVE_API,
  authDomain: import.meta.env.VITE_FIREBASE_DOMINIO_AUTH,
  projectId: import.meta.env.VITE_FIREBASE_ID_PROYECTO,
  storageBucket: import.meta.env.VITE_FIREBASE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_ID_REMITENTE,
  appId: import.meta.env.VITE_FIREBASE_ID_APP,
}

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)
export const auth = getAuth(app)

export const COLECCION_PRODUCTOS = 'productos'
export const COLECCION_USUARIOS = 'usuarios'
export const COLECCION_CUPONES = 'cupones'
export const COLECCION_EQUIPO = 'equipo'
