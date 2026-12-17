import Titulo from './components/Titulo';
import './App.css'

function App() {

  const mensajeEjemplo = "Primera entrega";


  return (
    <main>
      <h1>Santo Kefir - Proyecto Ecommerce con React JS</h1>
      <h2>{mensajeEjemplo}</h2>
      <Titulo />
    </main>
  );
}

export default App