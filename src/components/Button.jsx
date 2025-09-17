import { useState } from "react";

 const Button = () =>{
    const [count, setCount] = useState(0)

    const addOne =() => {
        setCount(count + 1);
    }
    return(
        <button onClick={addOne}>Clicked! {count} Me</button>
    );
}

export default Button();