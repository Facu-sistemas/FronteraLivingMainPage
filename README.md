# fronteraliving.com — sitio nuevo

Sitio de marca y catálogo de Frontera Living, hecho con [Astro](https://astro.build) en modo estático. Sigue la *Guía para construir fronteraliving.com* y el *Manual de Identidad 2025*.

## Comandos

```sh
npm install
npm run dev      # servidor local en http://localhost:4321
npm run build    # chequea tipos y genera dist/
npm run preview  # sirve dist/ para revisarlo
```

## Dónde está cada cosa

- `src/content/productos/*.md`: un archivo por producto. Para sumar uno, copiar uno existente y cambiar los datos y las fotos.
- `src/assets/productos/`: fotos ya optimizadas (WebP, máx. 2400 px). Astro genera los tamaños responsive en el build.
- `src/assets/marca/`: logos en SVG extraídos del manual de marca.
- `src/data/sitio.ts`: menú, datos de contacto, números de la fábrica y colores por línea de colchones.
- `src/styles/global.css`: colores, tipografía y componentes base (mobile first).
- `public/.htaccess`: HTTPS, 404, caché y redirecciones 301 de las URLs del sitio viejo.

## Trabajá con nosotros

El formulario de `/trabaja-con-nosotros/` manda los datos al tablero interno (`POST /api/postulaciones`, repo Dashboards) y RRHH los ve en RRHH > Postulaciones. La URL del tablero va en `PUBLIC_TABLERO_URL` (ver `.env.example`) y se fija al compilar. El CV se sube directo a Supabase Storage con un link firmado de un solo uso.

## Publicar

`npm run build` y subir el **contenido** de `dist/` (incluido `.htaccess`) a la carpeta del dominio en cPanel:

- Revisión: `/home/frontera/prueba.fronteraliving.com/`
- Producción (cuando se apruebe): `public_html` — compilar con `npm run build:oficial`: usa fronteraliving.com, deja que Google la muestre y no publica las novedades marcadas `ejemplo: true`.
