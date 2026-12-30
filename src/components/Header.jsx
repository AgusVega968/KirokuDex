import {Link} from "react-router-dom"
const Header = ()=> {
    return (<header>
        <h1>KirokuDex </h1>
        <nav>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/explorar">Explorar</Link></li>
            <li><Link to="/mi-coleccion">Mi colección</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>
        </nav>
    </header>
)}
export { Header }