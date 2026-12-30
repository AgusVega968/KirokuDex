import { useContext } from "react"
import { ColeccionContext } from "../context/ColeccionContext"

const MiColeccion = () => {
const { animes } = useContext(ColeccionContext)
console.log("Mi colección:", animes)
  return (
    <main>
  {animes.length === 0 ? ( <p>Todavía no agregaste ningún anime a tu colección.</p>) :(
  <section>
  {animes.map((anime) => (
      <article key={anime.id}>
        <h2>{anime.title.english || anime.title.romaji}</h2>
        <img src={anime.coverImage.large} alt={anime.title.romaji}/>
        <p>Episodios: {anime.episodes || "No especificado"}</p>
      </article>
    ))}
  </section>
)}
      <h1>Mi Colección</h1>
      <p>Organiza tus animes favoritos.</p>
    </main>
  )
}

export { MiColeccion }