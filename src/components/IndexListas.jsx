const IndexListas = () => {
    const movies = ["Lord of Rings", "Start Wars", "Dune"]

    const HTMLMovies = movies.map((movie, index)=>{
        return(
            <p key={movie}>{index + 1} - {movie}</p>
        );
    })

    return(
        <div>
            <h1>Index de Listas</h1>
            {HTMLMovies}
        </div>
    );
}

export default IndexListas;