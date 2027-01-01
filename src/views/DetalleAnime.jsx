import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { obtenerAnimePorId } from "../services/anilist";
import { ColeccionContext } from "../context/ColeccionContext";
import { traducirDescripcion } from "../services/traduccion";

const DetalleAnime = () => {
  const { id } = useParams();
  const navegar = useNavigate();
  const { animes } = useContext(ColeccionContext);
  const [anime, setAnime] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const animeGuardado = animes.some(
    (animeColeccion) => animeColeccion.id === Number(id),
  );
  const [descripcionTraducida, setDescripcionTraducida] = useState("");
  const [traduciendo, setTraduciendo] = useState(false);
  const [errorTraduccion, setErrorTraduccion] = useState(false);
  const traduccionesEstados = {
    FINISHED: "Finalizado",
    RELEASING: "En emisión",
    NOT_YET_RELEASED: "Próximamente",
    CANCELLED: "Cancelado",
    HIATUS: "En pausa",
  };
  const traduccionesRoles = {
    MAIN: "Principal",
    SUPPORTING: "Secundario",
    BACKGROUND: "De fondo",
  };
  const [calificacion, setCalificacion] = useState(0);
  const calificarAnime = (puntuacion) => {
    const calificacionesGuardadas =
      JSON.parse(localStorage.getItem("calificacionesAnimes")) || {};

    calificacionesGuardadas[anime.id] = puntuacion;

    localStorage.setItem(
      "calificacionesAnimes",
      JSON.stringify(calificacionesGuardadas),
    );

    setCalificacion(puntuacion);
  };

  useEffect(() => {
    setCargando(true);
    setError(null);
    setAnime(null);
    setDescripcionTraducida("");
    setTraduciendo(false);
    setErrorTraduccion(false);

    const cargarAnime = async () => {
      try {
        const datos = await obtenerAnimePorId(id);
        setAnime(datos);
        if (datos.description) {
          setTraduciendo(true);

          try {
            const traduccion = await traducirDescripcion(datos.description);
            setDescripcionTraducida(traduccion);
          } catch (error) {
            console.error("Error al traducir:", error);
            setErrorTraduccion(true);
          } finally {
            setTraduciendo(false);
          }
        }
      } catch (error) {
        console.error("Error al cargar el anime:", error);
        setError("No pudimos cargar la información del anime.");
      } finally {
        setCargando(false);
      }
    };
    cargarAnime();
  }, [id]);

  useEffect(() => {
    const calificacionesGuardadas =
      JSON.parse(localStorage.getItem("calificacionesAnimes")) || {};
    setCalificacion(calificacionesGuardadas[anime?.id] || 0);
  }, [anime]);

  return (
    <main className="detalleAnime">
      <button className="botonVolver" onClick={() => navegar(-1)}>
        {" "}
        ← Volver{" "}
      </button>
      <h1>Detalle del anime</h1>

      {cargando && <p>Cargando anime...</p>}
      {error && <p>{error}</p>}
      {anime && (
        <>
          <section className="detalleContenido">
            <div className="detallePortada">
              <img src={anime.coverImage.large} alt={anime.title.romaji} />
            </div>

            <div className="detalleInformacion">
              <h2>{anime.title.english || anime.title.romaji}</h2>
              <p className="detalleColeccion">
                {" "}
                {animeGuardado
                  ? "✓ Este anime ya está en tu colección."
                  : "Este anime todavía no está en tu colección."}
              </p>

              <div className="detalleDatos">
                <p>
                  <strong>Episodios:</strong>{" "}
                  {anime.episodes || "No especificado"}
                </p>
                <p>
                  {" "}
                  <strong>Géneros:</strong> {anime.genres.join(", ")}{" "}
                </p>
                <p>
                  <strong>Puntuación:</strong>{" "}
                  {anime.averageScore
                    ? `${anime.averageScore}/100`
                    : "Sin puntuación"}
                </p>
                <div className="calificacionUsuario">
                  <h3>Mi calificación:</h3>
                  <div className="estrellas">
                    {[1, 2, 3, 4, 5].map((estrella) => (
                      <button
                        key={estrella}
                        onClick={() => calificarAnime(estrella)}
                        className={
                          estrella <= calificacion
                            ? "estrella activa"
                            : "estrella"
                        }
                      >
                        ★
                      </button>
                    ))}
                  </div>
                  <p>
                    {calificacion === 0
                      ? "Todavía no calificaste este anime."
                      : `Le diste ${calificacion} de 5 estrellas.`}
                  </p>
                </div>
                <p>
                  <strong>Estado:</strong> {""}{" "}
                  {traduccionesEstados[anime.status] || anime.status}{" "}
                </p>
              </div>
              <div className="detalleDescripcion">
                <h3>Sinopsis</h3>
                {traduciendo && <p>Traduciendo descripción...</p>}
                {!traduciendo && (
                  <p>
                    {descripcionTraducida ||
                      anime.description ||
                      "Sin descripción disponible"}
                  </p>
                )}
                {errorTraduccion && (
                  <p>
                    No pudimos traducir la descripción. Se muestra la original.
                  </p>
                )}
              </div>
            </div>
          </section>
          <section className="personajesAnime">
            <h3>Personajes</h3>

            {anime.characters?.edges?.length > 0 ? (
              <div className="contenedorPersonajes">
                {anime.characters.edges.map((personaje) => (
                  <article className="tarjetaPersonaje" key={personaje.node.id}>
                    {personaje.node.image?.large && (
                      <img
                        src={personaje.node.image.large}
                        alt={personaje.node.name.full}
                      />
                    )}
                    <h4>{personaje.node.name.full}</h4>
                    <p>{traduccionesRoles[personaje.role] || personaje.role}</p>
                  </article>
                ))}
              </div>
            ) : (
              <p>No hay personajes disponibles.</p>
            )}
          </section>
        </>
      )}
    </main>
  );
};
export { DetalleAnime };
