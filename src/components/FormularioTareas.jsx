import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import ListaTareas from "./listaTareas";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";

const FormularioTareas = () => {
  const {
  } = useForm ();

  const tareasLocalStorage = JSON.parse(localStorage.getItem("tareasKey")) || []

  const [tarea, setTarea] =useState(tareasLocalStorage); // estado[nombre del state, nombre de la fcion que va a actualizar el state] <- ya que no se puede manipular el state si no es con función; la recomendación como nombre de funcion es set+nombre del state. Luego se invoca al useState y entre () le indicamos con qué valor inicializamos, en este caso es un array y arranca vacío

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

useEffect(()=>{
  localStorage.setItem("tareasKey", JSON.stringify(tarea))
},[tarea])


  const posteriorValidacion = (data) => {
    // Guardar la tarea en el array
    setTarea([...tarea, data.tarea])
    // Limpiar el formulario
    reset ()
  };

  const borrarTarea = (nombreTarea) => {
    // creo una variable, y agarro el state de tareas, filtro, y de argumento pongo la fcion en forma de flecha, me invento un nombre que va a representar c/elemento del array, y me voy a quedar con todos estos que sean diferentes al que filtré
    const tareasFiltradas = tarea.filter((itemTarea)=> itemTarea !== nombreTarea);
    setTarea(tareasFiltradas)
  }

  return (
    <section>
      <Form onSubmit={handleSubmit(posteriorValidacion)}>
        <Form.Group className="mb-3 d-flex w-100 justify-content-between">
          <Form.Control
            type="text"
            placeholder="Ingresá una tarea"
            {...register("tarea", {
              required: "La tarea es un dato obligatorio",
              minLength: {
                value: 2,
                message: "La tarea debe tener al menos 2 caracteres",
              },
              maxLength: {
                value: 50,
                message: "La tarea debe tener como máximo 50 caracteres",
              },
            })}
          />

          <Button variant="info" type="submit">
            ➕
          </Button>
        </Form.Group>
        <Form.Text className="text-danger">{errors.tarea?.message}</Form.Text>
      </Form>
      <ListaTareas tareas={tarea} borrarTarea={borrarTarea}></ListaTareas> 
      {/* props ={state} */}
    </section>
  );
};

export default FormularioTareas;
