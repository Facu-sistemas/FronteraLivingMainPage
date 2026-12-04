import { getCollection, type CollectionEntry } from 'astro:content';

/** Novedades publicadas (sin borradores), de la más nueva a la más vieja. */
export async function getNovedades(): Promise<CollectionEntry<'novedades'>[]> {
  const todas = await getCollection('novedades', (n) => !n.data.borrador);
  return todas.sort((a, b) => b.data.fecha.getTime() - a.data.fecha.getTime());
}

export const fechaLarga = (d: Date) =>
  d.toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
