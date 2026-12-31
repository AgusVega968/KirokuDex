const TarjetaAnime = ({ anime }) => {
  return (
    <article>
      <h2>{anime.title.english || anime.title.romaji}</h2>
      <img src={anime.coverImage.large} alt={anime.title.romaji}/>
      <p>Episodios: {anime.episodes || "No especificado"}</p>
    </article>
  )
}
export { TarjetaAnime }