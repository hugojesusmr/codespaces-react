import { useEffect } from "react";

const useEffectChild = () => {

    useEffect(()=>{
        console.log("useEffectChild se Renderizo");
        
    })

    return(
        <div className="child">
            <h2>Este es un Componente Hijo</h2>
        </div>
    );
}

export default useEffectChild;