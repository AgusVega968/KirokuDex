import { createContext, useState, useEffect } from "react"

const ColeccionContext = createContext()
const ProveedorColeccion = ({ children: hijos }) => {
    const [animes, setAnimes] = useState(() => {
    
    const animesGuardados = localStorage.getItem("miColeccion")
    return animesGuardados ? JSON.parse(animesGuardados) : []
})
  useEffect(() => {
  localStorage.setItem("miColeccion", JSON.stringify(animes))}, [animes])
  return (
    <ColeccionContext.Provider value={{ animes, setAnimes}}>
      {hijos}
    </ColeccionContext.Provider>
  )
}

export { ColeccionContext, ProveedorColeccion }