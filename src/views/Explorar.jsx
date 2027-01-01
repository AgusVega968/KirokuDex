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
  const [busqueda, setBusqueda] = useState("")
  const [pagina, setPagina] = useState(1)
  const [cargandoMas, setCargandoMas] = useState(false)

  const generos = [...new Set(animes.flatMap((anime) => anime.genres))]
  const animesFiltrados = animes.filter((anime) => {

  const coincideGenero = generoSeleccionado === "Todos" ||anime.genres.includes(generoSeleccionado)

  const nombreAnime = (anime.title.english || anime.title.romaji).toLowerCase()
  const coincideBusqueda = nombreAnime.includes(busqueda.toLowerCase())
  return coincideGenero && coincideBusqueda
})

  const agregarAnime = (anime) => {
  setAnimesColeccion((animesActuales) => {
  const animeEncontrado = animesActuales.find((animeGuardado) => animeGuardado.id === anime.id )
  if (animeEncontrado) 
  return animesActuales
  return [...animesActuales, { ...anime, estado: "Pendiente" }]
  })
}
  const cargarMasAnimes = async () => {
  try {
    setCargandoMas(true)
    setError(null)

    const siguientePagina = pagina + 1
    const datos = await obtenerAnimes(siguientePagina)

    setAnimes((animesActuales) => [...animesActuales, ...datos])
    setPagina(siguientePagina)

  } catch (error) {
    console.error("Error al cargar más animes:", error)
    setError("No pudimos cargar más animes. Intentá nuevamente.")
  } finally {
    setCargandoMas(false)
  }
}
  useEffect(() => {
    const cargarAnimes = async () => {
      try {
       const datos = await obtenerAnimes(1)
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
    <main className="Explorar">
      <h1>Explorar Anime</h1>
      <p>Encontrá tus animes y personajes favoritos.</p>

      <div className="filtrosExplorar">
      <div className="campoFiltro">
      <label htmlFor="busqueda">Buscar anime:</label>
      <input type="text" id="busqueda" placeholder="🔍Escribí el nombre de un anime..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)}/>
      </div>

      <div className="campoFiltro">
      <label htmlFor="genero">Filtrar por género:</label>
      <select id="genero" value={generoSeleccionado} onChange={(e) => setGeneroSeleccionado(e.target.value)}>
      <option value="Todos">🌪️Todos los géneros</option>

      {generos.map((genero) => (<option key={genero} value={genero}>{traduccionesGeneros[genero] || genero} </option> ))}
      </select>
      </div>
      </div>

      {cargando && <p>Cargando animes...</p>}
      {error && <p>{error}</p>}

{!cargando && !error && (
      <>
      <section>
      {animesFiltrados.length === 0 ? (<p>No encontramos animes de este género.</p>) : (
        <div className="contenedorAnimes">
        {animesFiltrados.map((anime) => {
           const animeGuardado = animesColeccion.some((animeColeccion) => animeColeccion.id === anime.id)
           return (
          <div className="itemAnime" key={anime.id}>
           <TarjetaAnime anime={anime} />
            <button onClick={() => agregarAnime(anime)} disabled={animeGuardado}>{animeGuardado ? "Ya está en tu colección" : "Agregar a mi colección"} </button>
          </div>
           )
         })}
         </div>
      )}
      </section>
      <div className="contenedorCargarMas">
    <button onClick={cargarMasAnimes} disabled={cargandoMas}>
    {cargandoMas ? "Cargando..." : "Cargar más animes"}
    </button>
  </div>
  </>
      )}
    </main>
  )}
export { Explorar }