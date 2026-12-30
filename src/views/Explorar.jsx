import { useEffect, useState } from "react"
import { obtenerAnimes } from "../services/anilist"
import { useContext } from "react"
import { ColeccionContext } from "../context/ColeccionContext"

const Explorar = () => {
  const { animes: animesColeccion, setAnimes: setAnimesColeccion } = useContext(ColeccionContext)
  console.log("Animes de mi colección:", animesColeccion)

  const [animes, setAnimes] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  const agregarAnime = (anime) => {
  setAnimesColeccion((animesActuales) => {
  const animeEncontrado = animesActuales.find((animeGuardado) => animeGuardado.id === anime.id )
  if (animeEncontrado) 
  return animesActuales
  return [...animesActuales, { ...anime, estado: "Pendiente" }]
  })
}
  useEffect(() => {
    const cargarAnimes = async () => {
      try {
       const datos = await obtenerAnimes()
        setAnimes(datos)
      } catch (error) {
        console.error("Error al cargar los animes:", error)
        setError("No pudimos cargar los animes. Intente nuevamente.")
      } finally {
        setCargando(false)
      }
    }

    cargarAnimes()
  }, [])

  return (
    <main>
      <h1>Explorar Anime</h1>
      <p>Encontrá tus animes y personajes favoritos.</p>

      {cargando && <p>Cargando animes...</p>}
      {error && <p>{error}</p>}

{!cargando && !error && (
      <section>
        {animes.map((anime) => (
          <article key={anime.id}>
            <h2>{anime.title.english || anime.title.romaji}</h2>

            <img src={anime.coverImage.large} alt={anime.title.romaji}/>

            <p>Episodios: {anime.episodes || "No especificado"}</p>
            <button onClick={() => agregarAnime(anime)}> Agregar a mi colección </button>
          </article>
        ))}
      </section>
      )}
    </main>
  )
}

export { Explorar }