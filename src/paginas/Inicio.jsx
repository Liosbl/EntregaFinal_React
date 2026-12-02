import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import { Row, Col } from 'react-bootstrap'
import { FaLeaf } from 'react-icons/fa'
import ItemListContainer from '../componentes/Productos/ItemListContainer'

function Inicio() {
  return (
    <>
      <Helmet>
        <title>Raíz · Vivero online</title>
        <meta
          name="description"
          content="Plantas de interior, exterior y suculentas cultivadas en nuestro vivero de Buenos Aires, con guía de luz y riego."
        />
      </Helmet>

      <Row className="hero align-items-center g-4">
        <Col xs={12} md={7}>
          <h1>Plantas que llegan sanas a tu casa</h1>
          <p>
            Las cultivamos en nuestro vivero y las enviamos en maceta, con una guía de riego y luz
            para cada una.
          </p>
          <Link to="/productos" className="btn btn-warning btn-lg rounded-pill">
            <FaLeaf /> Ver todas las plantas
          </Link>
        </Col>
        <Col xs={12} md={5} className="text-center">
          <img src="/img/productos/monstera.svg" alt="Monstera en maceta" className="hero-img" />
        </Col>
      </Row>

      <section className="seccion">
        <h2 className="titulo-seccion">Plantas en oferta</h2>
        <ItemListContainer soloOfertas />
      </section>
    </>
  )
}

export default Inicio
