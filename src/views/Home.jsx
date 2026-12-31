import { Link } from "react-router-dom"
import { useEffect, useState } from "react"
import { obtenerAnimes } from "../services/anilist"
import { TarjetaAnime } from "../components/TarjetaAnime"

const Home = () => {
const [animes, setAnimes] = useState([])
const [cargando, setCargando] = useState(true)
const [error, setError] = useState(null)

useEffect(() => {
  const cargarAnimes = async () => {
    try {
      const datos = await obtenerAnimes()
      setAnimes(datos.slice(0, 6))
    } catch (error) {
      console.error("Error al cargar los animes:", error)
      setError("No pudimos cargar los animes destacados.")
    } finally {
      setCargando(false)
    }
  }
  cargarAnimes()
}, [])

  return (
    <main className="home">
      <h1>Bienvenido a KirokuDex</h1>
      <p>Descubrí el universo del anime, explorá nuevos títulos
        y organizá tus favoritos en tu propia colección.</p>
        <section>

        <h2>¿Qué podés hacer en KirokuDex?</h2>

        <div>
          <h3>Explorar animes</h3>
          <p>Descubrí nuevos animes y conocé sus detalles.</p>
          <Link to="/explorar">Explorar animes</Link>
        </div>

        <div>
          <h3>Mi colección</h3>
          <p>Guardá tus animes favoritos y organizá tu progreso.</p>
          <Link to="/mi-coleccion">Ver mi colección</Link>
        </div>
      </section>
      <section>
      <h2>Animes destacados</h2>
   {cargando && <p>Cargando animes destacados...</p>}
   {error && <p>{error}</p>}
   {!cargando && !error && (
    <div className="contenedorDestacados">
      {animes.map((anime) => (
        <TarjetaAnime key={anime.id} anime={anime} />
      ))}
    </div>
  )}

  <Link to="/explorar">Ver todos los animes</Link>
</section>
    </main>
  )
}
export { Home }