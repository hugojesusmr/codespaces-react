
const RenderizadoCondicional = () => {

    const condition = false;

    return(
        <div>
            <h1>Renderizado Condicional </h1>
                {
                    condition ? (
                        <h2>La Condicion se cumple</h2>
                    ):(
                        <h2>La Condicion no se cumple</h2>
                    )}
        </div>
    );
}

export default RenderizadoCondicional;