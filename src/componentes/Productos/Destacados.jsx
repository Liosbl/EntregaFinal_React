// Plantas destacadas para la página de inicio (campo "destacado" en true)
import { useState, useEffect } from 'react'
import { Alert } from 'react-bootstrap'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db, COLECCION_PRODUCTOS } from '../../firebase/config'
import ItemList from './ItemList'
import Cargando from '../Cargando/Cargando'

function Destacados() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const productosRef = collection(db, COLECCION_PRODUCTOS)
    const consulta = query(productosRef, where('destacado', '==', true))

    getDocs(consulta)
      .then((respuesta) => {
        setProductos(respuesta.docs.map((documento) => ({ ...documento.data(), id: documento.id })))
      })
      .catch(() => setError('No pudimos cargar las plantas destacadas. Recargá la página.'))
      .finally(() => setCargando(false))
  }, [])

  if (cargando) return <Cargando texto="Cargando destacadas..." />
  if (error) return <Alert variant="danger">{error}</Alert>
  if (productos.length === 0) {
    return <Alert variant="light">Todavía no hay plantas destacadas.</Alert>
  }

  return <ItemList productos={productos} />
}

export default Destacados
