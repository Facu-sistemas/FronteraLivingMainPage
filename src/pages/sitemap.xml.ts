import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getNovedades } from '../lib/novedades';

// Lista de páginas para Google. Los productos y las novedades se suman solos. Hotelería no va: hoy no está en el menú.
const fijas = ['/', '/empresa/', '/productos/', '/living/', '/descanso/', '/novedades/', '/contacto/', '/trabaja-con-nosotros/'];

export const GET: APIRoute = async ({ site }) => {
  const productos = (await getCollection('productos')).map((p) => ({ ruta: `/${p.data.seccion}/${p.id}/`, fecha: undefined }));
  const novedades = (await getNovedades()).map((n) => ({ ruta: `/novedades/${n.id}/`, fecha: n.data.fecha }));
  const urls = [...fijas.map((ruta) => ({ ruta, fecha: undefined })), ...productos, ...novedades]
    .map(({ ruta, fecha }) => `  <url><loc>${new URL(ruta, site)}</loc>${fecha ? `<lastmod>${fecha.toISOString().slice(0, 10)}</lastmod>` : ''}</url>`)
    .join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
