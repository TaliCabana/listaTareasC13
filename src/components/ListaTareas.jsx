import ListGroup from 'react-bootstrap/ListGroup';
import ItemTarea from './ItemTarea';

const listaTareas = ({tareas, borrarTarea}) => {
    return (
    <ListGroup className='mt-5'>
        {
            // para recorrer cada elemento: map, que es inmutable. Sus argumentos que son palabras inventadas: (elemento, posición). Como la funcion flecha tendrá una sola linea, no hace falta {}
            tareas.map((tarea, indice)=> <ItemTarea key={indice} tareas={tarea} borrarTarea={borrarTarea}></ItemTarea>) 
        }
         
    </ListGroup>
    );
};

export default listaTareas;