import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

const FormularioTareas = () => {
  return (
    <section>
      <Form>
        <Form.Group
          className="mb-3 d-flex w-100 justify-content-between"
        >
          <Form.Control type="text" placeholder="Ingresá una tarea" className="" />

          <Button variant="primary" type="submit">
            ➕
          </Button>
        </Form.Group>
        <Form.Text className="text-danger">
          Error al cargar la tarea.
        </Form.Text>
      </Form>
    </section>
  );
};

export default FormularioTareas;
