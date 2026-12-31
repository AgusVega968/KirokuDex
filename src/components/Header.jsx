import {NavLink} from "react-router-dom"
const Header = ()=> {
    return (<header className="encabezado">
        <h1 className="logo">KirokuDex </h1>
        <nav className="navegacion">
            <ul>
            <li><NavLink to="/">Inicio</NavLink></li>
            <li><NavLink to="/explorar">Explorar</NavLink></li>
            <li><NavLink to="/mi-coleccion">Mi colección</NavLink></li>
            <li><NavLink to="/contacto">Contacto</NavLink></li>
            </ul>
        </nav>
    </header>
)}
export { Header }