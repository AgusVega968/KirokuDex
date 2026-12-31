import { Link } from "react-router-dom"
const Footer = () => {
  return (
    <footer className="piePagina">
      <h3>KirokuDex</h3>
      <p>Tu espacio para descubrir y organizar tus animes favoritos.</p>
      <nav>
        <Link to="/">Inicio</Link>
        <Link to="/explorar">Explorar</Link>
        <Link to="/mi-coleccion">Mi colección</Link>
        <Link to="/contacto">Contacto</Link>
     </nav>
      <p>© 2026 KirokuDex. Todos los derechos reservados.</p>
    </footer>
  )
}

export { Footer }