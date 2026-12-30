import { BrowserRouter, Routes, Route } from "react-router-dom"

import { Home } from "../views/Home"
import { Explorar } from "../views/Explorar"
import { MiColeccion } from "../views/MiColeccion"
import { Contacto } from "../views/Contacto"

const RouterApp = () => {
  return (
    <BrowserRouter>
      <Routes>
       <Route path="/" element={<Home />} />
        <Route path="/explorar" element={<Explorar />} />
        <Route path="/mi-coleccion" element={<MiColeccion />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>
    </BrowserRouter>
  )
}

export { RouterApp }