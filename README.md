# Bright Path Care Services

Sitio web construido con [Astro](https://astro.build). Requiere Node.js 22.23.4 o superior.

## Comandos

| Comando           | Acción                                              |
| :---------------- | :-------------------------------------------------- |
| `npm install`     | Instala las dependencias                            |
| `npm run dev`     | Inicia el servidor de desarrollo en `localhost:4321` |
| `npm run build`   | Genera el sitio de producción en `./dist/`          |
| `npm run preview` | Previsualiza el build localmente                    |

## Estructura

- `src/pages/`: una página por archivo, con las mismas rutas que el sitio de WordPress.
- `src/components/`: piezas reutilizables (cabecera, pie, formularios, galería, disponibilidad).
- `src/components/home/`: las secciones de la página de inicio, una por archivo.
- `src/styles/global.css`: colores, tipografías y espaciados de todo el sitio, incluidos los del rediseño (inicio, cabecera y pie).
- `src/data/site.ts`: teléfono, correo, dirección, menú, servicios y zonas de atención.
- `src/data/resources.ts`: las organizaciones de la página Resources.
- `src/content/blog/`: los artículos del blog, uno por archivo Markdown. Para agregar otro, copia uno y cambia sus datos.
- `src/data/housing.ts`: camas y vacantes de cada estado.
- `src/data/forms.ts`: campos de los formularios.
- `src/assets/`: imágenes, que Astro optimiza al generar el sitio.
- `src/assets/stock/`: fotos gratuitas de Pexels; su `README.md` dice de dónde viene cada una.

## Formularios

Los formularios todavía no envían datos: muestran un aviso con el teléfono y el correo.
Para activarlos, escribe en `formEndpoint` (`src/data/site.ts`) la URL del servicio que los recibirá.
