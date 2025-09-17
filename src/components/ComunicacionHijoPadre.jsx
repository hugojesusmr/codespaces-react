import { useState } from "react";

const ComunicacionHijoPadre = ({handleLogin}) => {
    const[userName, setUserName] = useState("Hugo");

    const handleClick = () => {
        handleLogin(userName);
    };

    return(
        <div className="child">
            <h2>Este es un Componente Hijo</h2>
            <p>Nombre de Usuario:{userName}</p>
            <button onClick={handleClick}>Login</button>
        </div>
    );
}

export default ComunicacionHijoPadre;