import  {useState} from 'react';
import UseEffectChild from './UseEffectChild'

const ComponenteUseEffect =() => {
    const [showUseEffect, setShowUseEffect ] = useState(true);

    return(
        <div>
            <h1>useEffect() | Ciclo de Vida de los Componentes</h1>
            <button onClick={()=>setShowUseEffect(!showUseEffect)}>Toggle Button</button>
            {showUseEffect && <UseEffectChild/>}
        </div>
    );
} 

export default ComponenteUseEffect;