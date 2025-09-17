import {useState} from 'react';

const AtributosDinamicos = () => {

    const[myText, setMyText] = useState("Tu Nombre");
    const[myValue, setMyValue] = useState("Lo que sea...");

    const handleInput = (e) => {
        console.log(e.target.value);
        setMyValue(e.target.value);
    }
    return(
        <div>
            <h1>Cambiando el Valor del Input</h1>
            <h2>{myValue}</h2>
            <input
                type='text'
                placeholder={myText}
                value={myValue}
                onChange={handleInput}/>
        </div>

    );
}

export default AtributosDinamicos;
