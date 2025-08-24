import Footer from "./components/Footer"
import FormularioTareas from "./components/FormularioTareas"

function App() {
    return (
    <>
      
      <main className="container my-4">
        <h1 className="text-center">Lista de tareas</h1>
        <FormularioTareas></FormularioTareas>
      </main>
      <Footer></Footer>
    </>
  )
}

export default App
