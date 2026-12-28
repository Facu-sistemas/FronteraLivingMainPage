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

**Para volver atrás:** en el Administrador de archivos de cPanel, extraer el zip de respaldo con destino `/home/frontera/` (ya trae adentro la carpeta `prueba.fronteraliving.com`) y aceptar que reemplace. Las carpetas nuevas (`empresa`, `productos`, `video`) quedan sin enlazar y se pueden borrar. La web oficial (`public_html`) no se tocó.

## A prueba, solo en local: animaciones en el Inicio (rama `animaciones-gsap`, 28/12/2026)

- Portada: entrada del título y, al bajar, el video se enmarca.
- Quiénes somos: el título se va llenando de color al leerlo.
- Sección nueva "De la madera al living": seis fotos de la planta y el Marea, unidas por una costura roja que avanza con el scroll (en celular, con el dedo). No está en la presentación: falta aprobarla.
- Novedades, productos y ubicación: una entrada corta, una sola vez.
- Con "reducir movimiento" activado no se carga ninguna animación.

Para volver a la versión sin animaciones: `git switch cambios-presentacion`.
