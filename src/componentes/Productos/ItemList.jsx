import { Row, Col } from 'react-bootstrap'
import Item from './Item'

function ItemList({ productos }) {
  return (
    <Row className="g-4">
      {productos.map((producto) => (
        <Col key={producto.id} xs={12} sm={6} lg={4} xl={3}>
          <Item producto={producto} />
        </Col>
      ))}
    </Row>
  )
}

export default ItemList
