import { Link } from "react-router-dom"

const TarjetaAnime = ({ anime }) => {
  return (
    <article className="tarjetaAnime">
      <h2 className="tarjetaTitulo">{anime.title.english || anime.title.romaji} </h2>
      <img className="tarjetaImagen" src={anime.coverImage.large} alt={anime.title.romaji}/>
      <p className="tarjetaEpisodios">Episodios: {anime.episodes || "No especificado"}</p>
      <Link className="tarjetaEnlace" to={`/anime/${anime.id}`}> Ver detalles</Link>
    </article>
  )
}
export { TarjetaAnime }