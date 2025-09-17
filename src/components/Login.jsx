import {useState} from 'react';
import ComunicacionPadreHijo from './ComunicacionHijoPadre.jsx';

const Login = () => {
    const[displayName, setDisplayName] = useState("");

    const login = (name) => {
        setDisplayName(name);
    }

    return(
        <div>
            <h1>Props | Comunicación entre Hijo - Padre</h1>
            <h2>Hola {displayName}</h2>
            <ComunicacionPadreHijo handleLogin={login}/>
        </div>
    );
}

export default Login;