import { createContext, useState } from "react"

const ColeccionContext = createContext()
const ProveedorColeccion = ({ children: hijos }) => {
    const [animes, setAnimes] = useState([])
  return (
    <ColeccionContext.Provider value={{ animes, setAnimes}}>
      {hijos}
    </ColeccionContext.Provider>
  )
}

export { ColeccionContext, ProveedorColeccion }