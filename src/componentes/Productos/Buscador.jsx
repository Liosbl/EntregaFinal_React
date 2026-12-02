import { InputGroup, Form } from 'react-bootstrap'
import { FaSearch } from 'react-icons/fa'

function Buscador({ valor, alCambiar }) {
  return (
    <InputGroup className="buscador">
      <InputGroup.Text>
        <FaSearch />
      </InputGroup.Text>
      <Form.Control
        type="search"
        placeholder="Buscar plantas por nombre o categoría..."
        value={valor}
        onChange={(e) => alCambiar(e.target.value)}
        aria-label="Buscar plantas"
      />
    </InputGroup>
  )
}

export default Buscador
