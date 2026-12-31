import { useState } from "react"

const Contacto = () => {
const [nombre, setNombre] = useState("")
const [email, setEmail] = useState("")
const [mensaje, setMensaje] = useState("")
const [enviado, setEnviado] = useState(false)
const [cargando, setCargando] = useState(false)
const [error, setError] = useState("")

const manejarEnvio = async(e) => { e.preventDefault() 
  setCargando(true)
  setEnviado(false)
  setError("")
 const datosFormulario = new FormData()
  datosFormulario.append("access_key", "516e7d06-d4b5-4166-b794-059edd0c1419")
  datosFormulario.append("name", nombre)
  datosFormulario.append("email", email)
  datosFormulario.append("message", mensaje)

  try {
    const respuesta = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: datosFormulario
    })

    const resultado = await respuesta.json()

    if (respuesta.ok && resultado.success) {
      setEnviado(true)
      setNombre("")
      setEmail("")
      setMensaje("")
    } else {
      setError("No pudimos enviar tu mensaje. Intentá nuevamente.")
    }

  } catch (error) {
   console.error("Error de conexión:", error)
   setError("Ocurrió un problema de conexión. Revisá tu internet e intentá nuevamente.")
  } finally {
    setCargando(false)
    }
  }

 return (
  <main className="contacto">
    <h1>Contacto</h1>
    <p>¿Tenés alguna consulta o sugerencia? ¡Escribinos!</p>

  {enviado && (
  <p className="mensajeExito">¡Tu mensaje fue enviado correctamente! Gracias por contactarte con KirokuDex.</p>
    )}
  {error && <p className="mensajeError">{error}</p>}
  {cargando && <p>Enviando mensaje...</p>}

    <form className="formularioContacto" onSubmit={manejarEnvio}>
      <div className="campoContacto">
        <label htmlFor="nombre">Nombre:</label>
        <input type="text" id="nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} required/>
      </div>

      <div className="campoContacto">
        <label htmlFor="email">Correo electrónico:</label>
        <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required/>
      </div>
      <div className="campoContacto">
        <label htmlFor="mensaje">Mensaje:</label>
        <textarea id="mensaje" value={mensaje} onChange={(e) => setMensaje(e.target.value)} required/>
      </div>
      <button className="botonContacto" type="submit" disabled={cargando}>
      {cargando ? "Enviando..." : "Enviar mensaje"}
</button>
    </form>
  </main>
  )
}

export { Contacto }