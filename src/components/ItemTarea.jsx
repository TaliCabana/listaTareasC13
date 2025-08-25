import { Button, ListGroup } from "react-bootstrap";


const ItemTarea = ({tareas}) => {
  return (
    <div>
      <ListGroup.Item className="d-flex justify-content-between">{tareas}<Button variant="secondary">❌</Button></ListGroup.Item>
    </div>
  );
};

export default ItemTarea;
