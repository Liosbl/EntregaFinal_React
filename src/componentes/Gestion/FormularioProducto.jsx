import { Form, Row, Col, Spinner } from 'react-bootstrap'
import { FaSave, FaPlus, FaTimes } from 'react-icons/fa'
import { BotonPrincipal, BotonAccion, Panel } from '../estilos/Estilizados'

const CATEGORIAS = ['Interior', 'Exterior', 'Suculentas']

function FormularioProducto({
  datosForm,
  errores,
  manejarCambio,
  manejarEnvio,
  cancelarEdicion,
  modoEdicion,
  guardando,
}) {
  return (
    <Panel>
      <h2 className="fs-4 mb-3">{modoEdicion ? `Editar: ${datosForm.nombre}` : 'Agregar nueva planta'}</h2>

      <Form onSubmit={manejarEnvio} noValidate>
        <Form.Group className="mb-3" controlId="producto-nombre">
          <Form.Label>Nombre</Form.Label>
          <Form.Control
            name="nombre"
            value={datosForm.nombre}
            onChange={manejarCambio}
            placeholder="Ej: Calathea"
            isInvalid={!!errores.nombre}
          />
          <Form.Control.Feedback type="invalid">{errores.nombre}</Form.Control.Feedback>
        </Form.Group>

        <Row>
          <Col xs={12} sm={6}>
            <Form.Group className="mb-3" controlId="producto-precio">
              <Form.Label>Precio (ARS)</Form.Label>
              <Form.Control
                type="number"
                name="precio"
                min="1"
                value={datosForm.precio}
                onChange={manejarCambio}
                placeholder="Ej: 9500"
                isInvalid={!!errores.precio}
              />
              <Form.Control.Feedback type="invalid">{errores.precio}</Form.Control.Feedback>
            </Form.Group>
          </Col>
          <Col xs={12} sm={6}>
            <Form.Group className="mb-3" controlId="producto-stock">
              <Form.Label>Stock</Form.Label>
              <Form.Control
                type="number"
                name="stock"
                min="0"
                step="1"
                value={datosForm.stock}
                onChange={manejarCambio}
                placeholder="Ej: 10"
                isInvalid={!!errores.stock}
              />
              <Form.Control.Feedback type="invalid">{errores.stock}</Form.Control.Feedback>
            </Form.Group>
          </Col>
        </Row>

        <Form.Group className="mb-3" controlId="producto-categoria">
          <Form.Label>Categoría</Form.Label>
          <Form.Select
            name="categoria"
            value={datosForm.categoria}
            onChange={manejarCambio}
            isInvalid={!!errores.categoria}
          >
            <option value="">Elegí una categoría</option>
            {CATEGORIAS.map((categoria) => (
              <option key={categoria} value={categoria}>{categoria}</option>
            ))}
          </Form.Select>
          <Form.Control.Feedback type="invalid">{errores.categoria}</Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3" controlId="producto-descripcion">
          <Form.Label>Descripción</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            name="descripcion"
            value={datosForm.descripcion}
            onChange={manejarCambio}
            placeholder="Contá cómo es y qué la hace especial"
          />
        </Form.Group>

        <Row>
          <Col xs={12} sm={6}>
            <Form.Group className="mb-3" controlId="producto-luz">
              <Form.Label>Luz</Form.Label>
              <Form.Control name="luz" value={datosForm.luz} onChange={manejarCambio} placeholder="Ej: Media sombra" />
            </Form.Group>
          </Col>
          <Col xs={12} sm={6}>
            <Form.Group className="mb-3" controlId="producto-riego">
              <Form.Label>Riego</Form.Label>
              <Form.Control name="riego" value={datosForm.riego} onChange={manejarCambio} placeholder="Ej: Cada 7 días" />
            </Form.Group>
          </Col>
        </Row>

        <Form.Group className="mb-3" controlId="producto-imagen">
          <Form.Label>URL de la imagen</Form.Label>
          <Form.Control
            name="imagen"
            value={datosForm.imagen}
            onChange={manejarCambio}
            placeholder="https://... o /img/productos/lavanda.svg"
            isInvalid={!!errores.imagen}
          />
          <Form.Control.Feedback type="invalid">{errores.imagen}</Form.Control.Feedback>
          <Form.Text>Puede ser una imagen de internet o una de la carpeta public/img/productos.</Form.Text>
          {datosForm.imagen && (
            <div className="imagen-actual">
              <img src={datosForm.imagen} alt={`Vista previa de ${datosForm.nombre}`} />
              <span>Vista previa</span>
            </div>
          )}
        </Form.Group>

        <Form.Check
          className="mb-3"
          type="switch"
          id="producto-oferta"
          name="oferta"
          label="En oferta (se muestra en el inicio)"
          checked={datosForm.oferta}
          onChange={manejarCambio}
        />

        <div className="d-flex flex-wrap gap-2">
          <BotonPrincipal type="submit" disabled={guardando}>
            {guardando ? (
              <>
                <Spinner as="span" animation="border" size="sm" /> Guardando...
              </>
            ) : modoEdicion ? (
              <>
                <FaSave /> Actualizar planta
              </>
            ) : (
              <>
                <FaPlus /> Guardar planta
              </>
            )}
          </BotonPrincipal>

          {modoEdicion && (
            <BotonAccion type="button" onClick={cancelarEdicion} disabled={guardando}>
              <FaTimes /> Cancelar edición
            </BotonAccion>
          )}
        </div>
      </Form>
    </Panel>
  )
}

export default FormularioProducto
