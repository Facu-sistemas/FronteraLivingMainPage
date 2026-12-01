// @ts-check
import { defineConfig } from 'astro/config';

// Sitio estático: `npm run build` genera dist/, que se sube tal cual a cPanel.
// Mientras está en revisión vive en prueba.fronteraliving.com.
export default defineConfig({
  site: 'https://prueba.fronteraliving.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  image: { responsiveStyles: true },
});
