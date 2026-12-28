# Reporte de cambios de la web

Pedido en la presentación "Cambios páginas web 2026". Cada etapa se revisa y se aprueba antes de seguir.

## Etapa 1: cabecera e Inicio (28/12/2026) — para revisar

**Hecho**
- Cabecera: Empresa, Productos, Novedades y Contacto; a la derecha, Enviar CV e Ingresar (interno.fronteraliving.com). Se quitó "Menú".
- Inicio: portada, quiénes somos, novedades con flechas, productos por categoría y "Estamos acá" reducido a un tercio de pantalla.
- Se quitaron las dos imágenes grandes de Living y Descanso.
- Página Empresa: números, fotos de la planta, misión, visión y valores, que antes estaban en el Inicio.
- Página Productos: categorías y todos los modelos.
- Logo más chico y entero en las páginas sin foto (Enviar CV, Novedades).
- Carrusel de novedades: alto fijo y las tarjetas se deslizan de una a otra.
- Se quitó todo lo de reclamos y la página Garantía: se manejan por otro canal.
- Revisión contra el Manual de Marca 2025: "fabrica y comercializa" sobre el logo en el pie, misión y visión con el texto oficial y fondo de novedades en grises institucionales.
- Inicio: títulos "Novedades" y "Nuestros productos destacados"; se quitó Hotelería de las categorías.
- Contacto: acceso para proveedores.

**A prueba (no definitivo)**
- Portada con video de la planta en lugar de la foto. Falta la opinión del equipo; si no convence, vuelve la foto.

**Pendiente**
- **Antes de publicar:** reemplazar o borrar la novedad de ejemplo "El Eclipse se viste de pana azul" (es ficticia).
- Redes sociales: faltan los links.
- Foto de un sillón ambientado.
- Mail o interno de Compras para el acceso de proveedores (hoy usa el teléfono general).
- Pictogramas del manual en las fichas de colchones: falta saber cuáles lleva cada modelo.
- Animaciones sutiles en textos e imágenes.
- Forma de cargar contenidos sin tocar archivos.
- SEO: el sitio está oculto para Google hasta la publicación definitiva.

**Observaciones y aprobación**
- (completar)

## Publicaciones en prueba.fronteraliving.com

| Fecha | Versión | Respaldo de lo anterior |
|---|---|---|
| 28/12/2026 | rama `cambios-presentacion`, commit 335c583 | `/home/frontera/respaldo-prueba-2026-12-28.zip` (cPanel) |
| 28/12/2026 (tarde) | rama `animaciones-gsap`, commit b36d59e: animaciones y video aéreo | `/home/frontera/respaldo-prueba-2026-12-28-b.zip` (cPanel) |
| 28/12/2026 (botones y SEO) | rama `animaciones-gsap`, commit 8c3ed99 | `/home/frontera/respaldo-prueba-2026-12-28-c.zip` (cPanel) |
| 28/12/2026 (Ver empresa, sin Hotelería) | rama `animaciones-gsap`, commit 8f11765 | `/home/frontera/respaldo-prueba-2026-12-28-d.zip` (cPanel) |

**Para volver atrás:** en el Administrador de archivos de cPanel, extraer el zip de respaldo con destino `/home/frontera/` (ya trae adentro la carpeta `prueba.fronteraliving.com`) y aceptar que reemplace. Las carpetas nuevas (`empresa`, `productos`, `video`) quedan sin enlazar y se pueden borrar. La web oficial (`public_html`) no se tocó.

## A prueba: animaciones en el Inicio (rama `animaciones-gsap`, 28/12/2026)

- Portada: entrada del título y, al bajar, el video se enmarca.
- Quiénes somos: el título se va llenando de color al leerlo.
- Se probó una sección "De la madera al living" con desplazamiento horizontal y se sacó: los usuarios se pierden y no se quieren secciones nuevas en el Inicio. Queda en el commit 51cf4de.
- Novedades, productos y ubicación: una entrada corta, una sola vez.
- Con "reducir movimiento" activado no se carga ninguna animación.

Para volver a la versión sin animaciones: `git switch cambios-presentacion`.

### Se suma en la misma rama (28/12/2026)

- Portada: el video ahora muestra solo la fábrica desde el aire, con el cartel siempre a la vista y sin personas (toma DJI_0991, de 9 a 20,5 s, en loop con fundido). El anterior queda en el commit 00b7be6.
- Animaciones en el resto de las páginas (`src/scripts/animaciones-paginas.ts`): títulos, fotos que se destapan y tarjetas que suben. Empresa: los números cuentan hasta su valor. Colchones: el colchón llega cerrado y se abre en capas. Contacto: "acá." cae como el marcador. Páginas con isologo: se arma bloque por bloque.
- Arreglo: en celular, "Trabajá con nosotros" se pasaba 35 px de ancho por el campo del CV.

### Botones y SEO (28/12/2026)

- Celular: se saca la barra fija "Contacto / Llamar". Portada: un solo botón rojo "Ver empresa", que lleva a Empresa.
- SEO: títulos y descripciones por página, foto al compartir el link, datos de la empresa para Google (schema.org), ruta de navegación, `sitemap.xml`, `robots.txt` y redirección de www a sin www.
- `npm run build:oficial` arma la versión para fronteraliving.com: visible en Google (Lighthouse SEO 100) y sin las novedades de ejemplo. La de prueba sigue bloqueada a propósito, por eso ahí marca 66.
- Se borra la página de Hotelería. `/hoteleria/` y la dirección de la web vieja (`/contenidos/linea-hotelera`) llevan a Productos.
