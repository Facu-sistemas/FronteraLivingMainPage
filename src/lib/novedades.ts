import { getCollection, type CollectionEntry } from 'astro:content';
import { esOficial } from './oficial';

/** Novedades publicadas (sin borradores ni, en la versión oficial, las de ejemplo), de la más nueva a la más vieja. */
export async function getNovedades(): Promise<CollectionEntry<'novedades'>[]> {
  const todas = await getCollection('novedades', (n) => !n.data.borrador && !(esOficial && n.data.ejemplo));
  return todas.sort((a, b) => b.data.fecha.getTime() - a.data.fecha.getTime());
}

export const fechaLarga = (d: Date) =>
  d.toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
