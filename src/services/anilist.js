const obtenerAnimes = async () => {
  const consulta = `
    query {
      Page(page: 1, perPage: 20) {
        media(type: ANIME, isAdult: false) {
          id
          title {
            romaji
            english
          }
          coverImage {
            large
          }
          episodes
          genres
        }
      }
    }
  `

  const response = await fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    body: JSON.stringify({ query: consulta })
  })

  if (response.ok) {
    const data = await response.json()
    return data.data.Page.media
  } else {
    throw new Error("Error al consultar AniList")
  }
}

export { obtenerAnimes }
