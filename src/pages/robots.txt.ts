import type { APIRoute } from 'astro';
import { esOficial } from '../lib/oficial';

// En prueba no se bloquea el acceso: Google tiene que poder leer el "noindex" de cada página para respetarlo.
// En la oficial se mantienen los dos bloqueos que ya tenía la web vieja.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\n${esOficial ? `Disallow: /gestion/\nDisallow: /flash/\n\nSitemap: ${new URL('/sitemap.xml', site)}\n` : 'Allow: /\n'}`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
