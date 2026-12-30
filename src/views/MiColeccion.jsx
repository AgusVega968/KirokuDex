import { useContext } from "react"
import { ColeccionContext } from "../context/ColeccionContext"

const MiColeccion = () => {
const { animes, setAnimes } = useContext(ColeccionContext)
const eliminarAnime = (id) => { setAnimes((animesActuales) =>animesActuales.filter((anime) => anime.id !== id)
)}
const actualizarEstado = (id, nuevoEstado) => {setAnimes((animesActuales) => 
  animesActuales.map((anime) => anime.id === id ? { ...anime, estado: nuevoEstado }: anime
    )
  )
}
console.log("Mi colección:", animes)
  return (
    <main>
      <h1>Mi Colección</h1>
      <p>Organiza tus animes favoritos.</p>
  {animes.length === 0 ? ( <p>Todavía no agregaste ningún anime a tu colección.</p>) :(
  <section>
  {animes.map((anime) => (
      <article key={anime.id}>
        <h2>{anime.title.english || anime.title.romaji}</h2>
        <img src={anime.coverImage.large} alt={anime.title.romaji}/>
        <p>Episodios: {anime.episodes || "No especificado"}</p>
        <p>Estado: {anime.estado || "Pendiente"}</p>
        <select value={anime.estado || "Pendiente"}
          onChange={(e) => actualizarEstado(anime.id, e.target.value)}>
            <option value="Pendiente">Pendiente</option>
            <option value="Viendo">Viendo</option>
            <option value="Terminado">Terminado</option>
        </select>
        <button onClick={() => eliminarAnime(anime.id)}>Eliminar de mi colección</button>
      </article>
    ))}
  </section>
)}
    </main>
  )
}

export { MiColeccion }