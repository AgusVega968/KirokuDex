import { useParams } from "react-router-dom"
import { useEffect, useState, useContext } from "react"
import { obtenerAnimePorId } from "../services/anilist"
import { ColeccionContext } from "../context/ColeccionContext"

const DetalleAnime = () => {
  const { id } = useParams()
  const { animes, setAnimes } = useContext(ColeccionContext)
  const [anime, setAnime] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const animeGuardado = animes.some(
  (animeColeccion) => animeColeccion.id === Number(id)
)

  useEffect(() => {
    const cargarAnime = async () => {
      try {
        const datos = await obtenerAnimePorId(id)
        setAnime(datos)
      } catch (error) {
        console.error("Error al cargar el anime:", error)
        setError("No pudimos cargar la información del anime.")
      } finally {
        setCargando(false)
      }
    }

    cargarAnime()
  }, [id])

  return (
    <main>
      <h1>Detalle del anime</h1>
       {cargando && <p>Cargando anime...</p>}
       {error && <p>{error}</p>}
       {anime && (
        <section>
          {animeGuardado ? (
        <p>Este anime ya está en tu colección.</p>) : (<p>Este anime todavía no está en tu colección.</p>)}
          <h2>{anime.title.english || anime.title.romaji}</h2>
          <img src={anime.coverImage.large} alt={anime.title.romaji}/>

          <p>Episodios: {anime.episodes || "No especificado"}</p>
          <p>Géneros: {anime.genres.join(", ")}</p>
          <p>Descripción: {anime.description || "Sin descripción disponible"}</p>
          <p>Puntuación: {anime.averageScore || "Sin puntuación"}</p>
          <p>Estado: {anime.status}</p>
        </section>
      )}
    </main>
  )
}
export { DetalleAnime }