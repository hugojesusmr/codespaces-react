import './App.css';
//import Button from './components/Button.jsx'
//import AtributosDinamicos from './components/AtributosDinamicos.jsx'
//import RenderizadoCondicional from './components/RenderizadoCondicional';
//import RenderizadoListas from './components/RenderizadoListas';
//import Persona from './components/Persona';
//import IndexListas from './components/IndexListas';
//import ListaObjetos from './components/ListaObjetos';
import ComunicacionPadreHijo from './components/ComunicacionPadreHijo';
import ComunicacionHijoPadre from './components/ComunicacionHijoPadre';
import Login from './components/Login';

function App() {
      const texto = "Variable desde el Padre";
     
  return (
    <div>
      {/* <ListaObjetos/> */}
      {/* <ComunicacionPadreHijo message={texto}/> */}
      <Login/>
    </div>
  );
}

export default App;
