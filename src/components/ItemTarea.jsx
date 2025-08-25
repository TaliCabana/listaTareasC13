import { Button, ListGroup } from "react-bootstrap";


const ItemTarea = ({tareas, borrarTarea}) => {
  return (
    <div>
      <ListGroup.Item className="d-flex justify-content-between">{tareas}{" "}
        <Button variant="secondary" onClick={()=> borrarTarea(tareas)}>❌</Button></ListGroup.Item>
    </div>
  );
};

export default ItemTarea;
