import { Button, ListGroup } from "react-bootstrap";


const ItemTarea = () => {
  return (
    <div>
      <ListGroup.Item className="d-flex justify-content-between">Alguna tarea<Button variant="secondary">❌</Button></ListGroup.Item>
    </div>
  );
};

export default ItemTarea;
