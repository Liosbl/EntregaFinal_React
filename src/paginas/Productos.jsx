import { Helmet } from 'react-helmet'
import ItemListContainer from '../componentes/Productos/ItemListContainer'

function Productos() {
  return (
    <section className="seccion">
      <Helmet>
        <title>Todas las plantas · Raíz</title>
        <meta name="description" content="Catálogo completo del vivero Raíz: buscá plantas por nombre o categoría." />
      </Helmet>

      <h1 className="titulo-seccion">Todas las plantas</h1>
      <ItemListContainer />
    </section>
  )
}

export default Productos
