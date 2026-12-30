import { useEffect, useState } from "react"
import { obtenerAnimes } from "../services/anilist"

const Explorar = () => {
  const [animes, setAnimes] = useState([])
  const [cargando, setCargando] = useState(true)


  useEffect(() => {
    const cargarAnimes = async () => {
      try {
        const datos = await obtenerAnimes()
        setAnimes(datos)
      } catch (error) {
        alert("Error al cargar los animes:", error)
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

      <section>
        {animes.map((anime) => (
          <article key={anime.id}>
            <h2>{anime.title.english || anime.title.romaji}</h2>

            <img
              src={anime.coverImage.large}
              alt={anime.title.romaji}
            />

            <p>Episodios: {anime.episodes || "No especificado"}</p>
          </article>
        ))}
      </section>
    </main>
  )
}

export { Explorar }