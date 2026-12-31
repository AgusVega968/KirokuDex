const limpiarDescripcion = (texto) => {
  const elemento = document.createElement("div") 
  elemento.innerHTML = texto
  return elemento.textContent || elemento.innerText || ""
}
const traducirDescripcion = async (texto) => {
  const textoLimpio = limpiarDescripcion(texto)

  const parametros = new URLSearchParams({q: textoLimpio,langpair: "en|es"
  })

  const response = await fetch(`https://api.mymemory.translated.net/get?${parametros}`)

  if (!response.ok) {
    throw new Error("No se pudo traducir la descripción")
  }

  const datos = await response.json()

  if (datos.responseStatus !== 200) {
    throw new Error("El servicio de traducción devolvió un error")
  }
  return datos.responseData.translatedText
}
export { traducirDescripcion}