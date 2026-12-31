import { BrowserRouter, Routes, Route } from "react-router-dom"

import { Home } from "../views/Home"
import { Explorar } from "../views/Explorar"
import { MiColeccion } from "../views/MiColeccion"
import { Contacto } from "../views/Contacto"
import { Header } from "../components/Header"
import { ProveedorColeccion } from "../context/ColeccionContext"
import { DetalleAnime } from "../views/DetalleAnime"
import { Footer } from "../components/Footer"

const RouterApp = () => {
  return (
    <ProveedorColeccion>
    <BrowserRouter>
    <Header/>
      <Routes>
       <Route path="/" element={<Home />} />
        <Route path="/explorar" element={<Explorar />} />
        <Route path="/mi-coleccion" element={<MiColeccion />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/anime/:id" element={<DetalleAnime />} />
      </Routes>
      <Footer />
    </BrowserRouter>
    </ProveedorColeccion>
  )
}
export { RouterApp }