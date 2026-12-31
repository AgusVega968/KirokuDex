import { useEffect, useState, useContext } from "react"
import { obtenerAnimes } from "../services/anilist"
import { ColeccionContext } from "../context/ColeccionContext"
import { TarjetaAnime } from "../components/TarjetaAnime"

const Explorar = () => {
  const traduccionesGeneros = {
  Action: "Acción",
  Adventure: "Aventura",
  Comedy: "Comedia",
  Drama: "Drama",
  Fantasy: "Fantasía",
  Horror: "Terror",
  Romance: "Romance",
  "Sci-Fi": "Ciencia ficción",
  Mystery: "Misterio",
  Psychological: "Psicológico",
  Thriller: "Suspenso",
  Sports: "Deportes",
  Supernatural: "Sobrenatural",
  Music: "Música",
  SliceOfLife: "Recuentos de la vida"
}
  const { animes: animesColeccion, setAnimes: setAnimesColeccion } = useContext(ColeccionContext)
  console.log("Animes de mi colección:", animesColeccion)

  const [animes, setAnimes] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [generoSeleccionado, setGeneroSeleccionado] = useState("Todos")

  const generos = [...new Set(animes.flatMap((anime) => anime.genres))]
  const animesFiltrados = generoSeleccionado === "Todos"
  ? animes
  : animes.filter((anime) => anime.genres.includes(generoSeleccionado))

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
      <label htmlFor="genero">Filtrar por género:</label>

      <select id="genero" value={generoSeleccionado} onChange={(e) => setGeneroSeleccionado(e.target.value)}>
      <option value="Todos">Todos los géneros</option>

      {generos.map((genero) => (<option key={genero} value={genero}>{traduccionesGeneros[genero] || genero} </option> ))}
      </select>

      {cargando && <p>Cargando animes...</p>}
      {error && <p>{error}</p>}

{!cargando && !error && (
      <section>
      {animesFiltrados.length === 0 ? (<p>No encontramos animes de este género.</p>) : (
        animesFiltrados.map((anime) => {
           const animeGuardado = animesColeccion.some((animeColeccion) => animeColeccion.id === anime.id)
           return (
          <div key={anime.id}>
           <TarjetaAnime anime={anime} />
            <button onClick={() => agregarAnime(anime)} disabled={animeGuardado}>{animeGuardado ? "Ya está en tu colección" : "Agregar a mi colección"} </button>
          </div>
           )
         })
      )}
      </section>
      )}
    </main>
  )
}

export { Explorar }