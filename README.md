# KirokuDex

**KirokuDex** es una aplicación web desarrollada con React que permite explorar animes, consultar información detallada y crear una colección personal de títulos favoritos.

## Funcionalidades

- **Inicio:** bienvenida y selección de animes destacados.
- **Explorar animes:** catálogo de animes obtenido desde la API de AniList.
- **Carga de más animes:** permite ampliar el catálogo de 50 en 50 mediante un botón.
- **Buscador:** búsqueda de animes por nombre.
- **Filtro por género:** permite filtrar el catálogo según el género seleccionado.
- **Detalle del anime:** muestra información como portada, episodios, géneros, puntuación, estado y sinopsis.
- **Calificación personal:** permite calificar cada anime de 1 a 5 estrellas.
- **Mi colección:** permite agregar, consultar, actualizar el estado y eliminar animes de una colección personal.
- **Almacenamiento local:** la colección se guarda en `localStorage` para conservar los datos al recargar la página.
- **Contacto:** formulario con validación y envío de mensajes mediante Web3Forms.
- **Diseño responsive:** interfaz adaptable a distintos tamaños de pantalla.
- **Navegación:** rutas gestionadas con React Router DOM.

## Tecnologías utilizadas

- React
- JavaScript
- HTML5
- CSS3
- React Router DOM
- AniList GraphQL API
- Fetch API
- Web3Forms
- LocalStorage
- Vite
- Git y GitHub

## API utilizada

Para obtener la información de los animes se utiliza la API pública de **AniList**, mediante consultas GraphQL.

- Documentación: https://docs.anilist.co/
- Endpoint: https://graphql.anilist.co

La información obtenida incluye títulos, portadas, episodios, géneros, puntuaciones, estados y descripciones.

## Instalación y ejecución

Para ejecutar el proyecto localmente:

1. Clonar el repositorio:

   ```bash
   git clone URL_DEL_REPOSITORIO
   ```

2. Ingresar a la carpeta del proyecto:

   ```bash
   cd NOMBRE_DE_LA_CARPETA
   ```

3. Instalar las dependencias:

   ```bash
   npm install
   ```

4. Iniciar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

5. Abrir en el navegador la dirección que indique Vite, normalmente `http://localhost:5173/`.

## Estructura del proyecto

```text
src/
├── components/
├── context/
├── router/
├── services/
├── views/
├── App.jsx
├── main.jsx
└── index.css
```

- `components/`: componentes reutilizables de la aplicación.
- `context/`: contexto global para administrar la colección.
- `router/`: configuración de las rutas.
- `services/`: funciones para consultar las APIs.
- `views/`: páginas principales de la aplicación.

## Estado del proyecto

Proyecto finalizado. Aplicación desarrollada con React y JavaScript.

## Autora

Proyecto desarrollado como trabajo práctico Final para aplicar conocimientos de React, JavaScript y desarrollo web.

---

**KirokuDex — Descubrí, explorá ,califica y organizá tus animes favoritos.**
