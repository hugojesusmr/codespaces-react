import "./Navbar.css"

const Navbar = () =>{
    return(
        <nav>
            <h1>
                <span className="logo-morado">OGUH</span>
                <span className="logo-negro">DEV</span>
                <span className="logo-morado">.</span>
            </h1>
            <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">Sobre Mi</a></li>
                <li><a href="#">Habilidades</a></li>
                <li><a href="#">Portafolio</a></li>
                <li><a href="#">Contacto</a></li>
                <i className="fa-solid fa-xmark"></i>
            </ul>
                <i className="fa-solid fa-bars"></i>
        </nav>
    );
}

export default Navbar;