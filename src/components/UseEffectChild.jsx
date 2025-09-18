import { useState,useEffect } from "react";

const UseEffectChild = () => {
    
    const [counter, setCounter] = useState(0)
    
    useEffect(()=>{
        console.log("Child se ha montado");
    },[counter])

    return(
        <div className="child">
            <h2>Este es un Componente Hijo</h2>
            <h3>{counter}</h3>
            <button onClick={()=>setCounter(counter + 1)}>+</button>
        </div>
    );
}

export default UseEffectChild;