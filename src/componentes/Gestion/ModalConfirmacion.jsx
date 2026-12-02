import { Modal, Button, Spinner } from 'react-bootstrap'
import { FaTrash } from 'react-icons/fa'

function ModalConfirmacion({ mostrar, titulo, mensaje, textoConfirmar = 'Eliminar', procesando = false, alConfirmar, alCancelar }) {
  return (
    <Modal show={mostrar} onHide={alCancelar} centered>
      <Modal.Header closeButton>
        <Modal.Title as="h2" className="fs-4">{titulo}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p className="mb-0">{mensaje}</p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="outline-secondary" onClick={alCancelar} disabled={procesando}>
          Cancelar
        </Button>
        <Button variant="danger" onClick={alConfirmar} disabled={procesando}>
          {procesando ? (
            <Spinner as="span" animation="border" size="sm" role="status" aria-label="Procesando" />
          ) : (
            <>
              <FaTrash /> {textoConfirmar}
            </>
          )}
        </Button>
      </Modal.Footer>
    </Modal>
  )
}

export default ModalConfirmacion
