import { useContext } from "react"
import { ColeccionContext } from "../context/ColeccionContext"
import { TarjetaAnime } from "../components/TarjetaAnime"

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
    <main className="miColeccion">
      <h1>Mi Colección</h1>
      <p>Organiza tus animes favoritos.</p>
  {animes.length === 0 ? ( <p>Todavía no agregaste ningún anime a tu colección.</p>) :(
  <section  className="contenedorColeccion">
  {animes.map((anime) => (
      <div className="itemColeccion" key={anime.id}>
        <TarjetaAnime anime={anime} />
        <div className="controlEstado">
        <p>Estado: {anime.estado || "Pendiente"}</p>
        <select value={anime.estado || "Pendiente"}
          onChange={(e) => actualizarEstado(anime.id, e.target.value)}>
            <option value="Pendiente">Pendiente</option>
            <option value="Viendo">Viendo</option>
            <option value="Terminado">Terminado</option>
        </select>
        </div>
        <button className="botonEliminar" onClick={() => eliminarAnime(anime.id)}>Eliminar de mi colección</button>
      </div>
    ))}
  </section>
)}
    </main>
  )
}

export { MiColeccion }