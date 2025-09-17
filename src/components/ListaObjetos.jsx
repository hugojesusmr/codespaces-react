const ListaObjetos = () => {
    const animals = [
        {
            id: 1, 
            name:"dog"
        },
        {
            id: 2,
            name:"cat",
        },
        {
            id: 3,
            name: "bird",
        }
    ];

    const HTMLAnimals = animals.map((animal) =>{
        return(
            <div key={animal.id}>
                <h2>{animal.name}</h2>
            </div>
        );
    })

    return (
        <div>
            <h1>Renderizado de Objetos en Listas</h1>
            {HTMLAnimals}
        </div>

    );
}

export default ListaObjetos;