// @ts-check
import { defineConfig } from 'astro/config';

// Sitio estático: `npm run build` genera dist/, que se sube tal cual a cPanel.
// npm run build          -> prueba.fronteraliving.com (bloqueado para Google)
// npm run build:oficial  -> fronteraliving.com (visible en Google, sin las novedades de ejemplo)
// @ts-expect-error process existe al compilar; no hace falta sumar los tipos de Node solo para esto
const oficial = process.argv.includes('oficial');

export default defineConfig({
  site: oficial ? 'https://fronteraliving.com' : 'https://prueba.fronteraliving.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  image: { responsiveStyles: true },
});
