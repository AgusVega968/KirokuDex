const obtenerAnimes = async (pagina = 1) => {
  const consulta = `
    query {
      Page(page: ${pagina}, perPage: 50) {
        media(type: ANIME, isAdult: false, sort: POPULARITY_DESC) {
          id title {romaji english}
          coverImage {large }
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
 

  if (!response.ok) {
    throw new Error("Error al consultar Anilist")
  }

  const data = await response.json()
  return data.data.Page.media
}
const obtenerAnimePorId = async (id) => {
  const consulta = `
    query ($id: Int) {
      Media(id: $id, type: ANIME, isAdult: false) {
        id title {  romaji english }
        coverImage {large }
        episodes
        genres
        description
        averageScore
        status
        characters(page: 1, perPage: 6, sort: ROLE) {
      edges { role 
      node {id
      name {full
      }
      image {
        large
      }
    }
  }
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
    body: JSON.stringify({
      query: consulta,
      variables: { id: Number(id) }
    })
  })

  if (!response.ok) {
    throw new Error("No se pudo obtener el anime")
  }

  const data = await response.json()
  return data.data.Media
}


export { obtenerAnimes, obtenerAnimePorId }
