import { useState, useEffect } from 'react'
import { Alert } from 'react-bootstrap'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db, COLECCION_PRODUCTOS } from '../../firebase/config'
import ItemList from './ItemList'
import Buscador from './Buscador'
import Cargando from '../Cargando/Cargando'

function ItemListContainer({ soloOfertas }) {
  const [productos, setProductos] = useState([])
  const [busqueda, setBusqueda] = useState('')
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const productosRef = collection(db, COLECCION_PRODUCTOS)
    let consulta = productosRef
    if (soloOfertas) {
      consulta = query(productosRef, where('oferta', '==', true))
    }

    getDocs(consulta)
      .then((respuesta) => {
        setProductos(respuesta.docs.map((documento) => ({ ...documento.data(), id: documento.id })))
      })
      .catch(() => setError('No pudimos conectarnos con la base de datos. Revisá tu conexión y recargá la página.'))
      .finally(() => setCargando(false))
  }, [soloOfertas])

  const textoBuscado = busqueda.trim().toLowerCase()
  const productosFiltrados = productos.filter(
    (producto) =>
      producto.nombre.toLowerCase().includes(textoBuscado) ||
      producto.categoria.toLowerCase().includes(textoBuscado)
  )

  if (cargando) {
    return <Cargando texto="Cargando plantas..." />
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>
  }

  if (productos.length === 0) {
    return (
      <Alert variant="light">
        {soloOfertas ? 'Por ahora no hay plantas en oferta.' : 'Todavía no hay plantas cargadas.'}
      </Alert>
    )
  }

  if (soloOfertas) {
    return <ItemList productos={productos} />
  }

  return (
    <>
      <Buscador valor={busqueda} alCambiar={setBusqueda} />

      {productosFiltrados.length > 0 ? (
        <ItemList productos={productosFiltrados} />
      ) : (
        <Alert variant="light">Ninguna planta coincide con “{busqueda}”.</Alert>
      )}
    </>
  )
}

export default ItemListContainer
