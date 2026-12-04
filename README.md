# Semana de la Ciencia, Tecnología e Innovación 2026 · Dosquebradas

Landing page oficial de la **Semana CTI 2026** de Dosquebradas, organizada por la Alcaldía de Dosquebradas, la Cámara de Comercio de Dosquebradas y CINDETEMM.

La página reúne la información del evento: qué es, el cronograma de la convocatoria, la agenda de actividades del 9 al 13 de noviembre y los enlaces de inscripción a cada convocatoria.

## Secciones de la landing

| Sección | Componente | Descripción |
| --- | --- | --- |
| Navegación | `Navbar.jsx` | Barra fija con enlaces a cada sección y menú móvil. |
| Portada | `Hero.jsx`, `CircuitField.jsx`, `Logo.jsx` | Mensaje principal con fondo animado de circuitos en SVG. |
| ¿Qué es? | `About.jsx` | Presentación del evento y de sus organizadores. |
| Cronograma | `Agenda.jsx` | Etapas de la convocatoria y actividades de la semana. Marca automáticamente como "En curso" la etapa o el día que coincide con la fecha actual. |
| Agenda / pósters | `Poster.jsx` | Pósters oficiales enlazados a los formularios de inscripción, con requisitos habilitantes y matriz de evaluación desplegables. |
| Aliados | `Partners.jsx` | Carrusel infinito con los logos de organizadores y aliados. |
| Pie de página | `Footer.jsx` | Créditos e información institucional. |

## Tecnologías

- [React 19](https://react.dev/)
- [Vite](https://vite.dev/)
- ESLint
- CSS sin frameworks (`src/App.css`, `src/index.css`)
- Google Fonts (Montserrat y Space Grotesk) y Google Analytics (en `index.html`)

## Requisitos

- Node.js 20.19 o superior (recomendado: la versión LTS más reciente)
- npm

## Instalación

```bash
git clone <url-del-repositorio>
cd semanadelaciencia2026
npm install
cp .env.example .env
```

## Variables de entorno

| Variable | Descripción | Ejemplo |
| --- | --- | --- |
| `BASE_PATH` | Ruta base donde se publica la app. Usa `/` si va en la raíz del dominio o `/carpeta/` si va en un subdirectorio. | `/semanadelaciencia2026/` |

El valor se lee en `vite.config.js` y se aplica a todos los recursos de `public/` mediante la función `asset()` de `src/utils/asset.js`.

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con recarga en caliente (http://localhost:5173). |
| `npm run build` | Genera la versión de producción en `dist/`. |
| `npm run preview` | Sirve localmente el build de `dist/` para revisarlo. |
| `npm run lint` | Revisa el código con ESLint. |

## Estructura del proyecto

```
semanadelaciencia2026/
├── public/
│   ├── partners/          # Logos de organizadores y aliados
│   ├── poster/            # Pósters oficiales de cada convocatoria
│   ├── bg-landing.webp    # Fondo de las secciones centrales
│   └── favicon.png
├── src/
│   ├── components/        # Secciones de la landing
│   ├── data/content.js    # Textos, fechas, enlaces y logos
│   ├── utils/asset.js     # Antepone BASE_PATH a las rutas de public/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
└── .env.example
```

## Actualizar el contenido

Casi todo el contenido editable está en [`src/data/content.js`](src/data/content.js):

- **`navLinks`**: enlaces del menú.
- **`scheduleStages`**: etapas del cronograma. `start` y `end` (formato `YYYY-MM-DD`) determinan si la etapa está terminada, en curso o próxima.
- **`eventDays`**: actividades de la semana. `day` activa el indicador "En curso" y `hours` es opcional.
- **`posterPieces`**: pósters con su imagen, formulario de inscripción (`link`) y, opcionalmente, `criteria` (requisitos) y `matriz` (criterios de evaluación con puntaje).
- **`organizers`** y **`allies`**: logos del carrusel. El campo `style` permite ajustar el tamaño de cada logo.

Las imágenes nuevas van en `public/` y se referencian con `asset("/ruta/imagen.png")`.

## Despliegue

1. Ajusta `BASE_PATH` en `.env` según la ruta donde se publicará el sitio.
2. Ejecuta `npm run build`.
3. Sube el contenido de la carpeta `dist/` al servidor web.
