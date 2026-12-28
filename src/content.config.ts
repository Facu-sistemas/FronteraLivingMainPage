import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Un archivo .md por producto en src/content/productos/. Para sumar un producto
// no hace falta tocar código: copiar uno existente y cambiar los datos.
const productos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/productos' }),
  schema: ({ image }) =>
    z.object({
      nombre: z.string(),
      seccion: z.enum(['living', 'descanso']),
      /** Living: moderna | clasica. Descanso: espuma | soft | spring | eps */
      linea: z.enum(['moderna', 'clasica', 'espuma', 'soft', 'spring', 'eps']),
      tipo: z.string(),
      resumen: z.string(),
      orden: z.number().default(100),
      destacado: z.boolean().default(false),
      portada: image(),
      portadaAlt: z.string(),
      galeria: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      variantes: z.array(z.string()).default([]),
      medidas: z.array(z.string()).default([]),
      caracteristicas: z.array(z.string()).default([]),
    }),
});

// Novedades de la fábrica: un .md por novedad en src/content/novedades/. En el Inicio se ven las 2 últimas.
const novedades = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/novedades' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      fecha: z.coerce.date(),
      resumen: z.string(),
      imagen: image(),
      imagenAlt: z.string(),
      /** contener = producto recortado sobre fondo gris (no se corta); cubrir = foto ambientada. */
      ajuste: z.enum(['cubrir', 'contener']).default('cubrir'),
      /** true = no se publica (para dejar una novedad a medio escribir). */
      borrador: z.boolean().default(false),
      /** true = novedad inventada para mostrar el diseño: se ve en prueba y nunca sale en la versión oficial. */
      ejemplo: z.boolean().default(false),
    }),
});

export const collections = { productos, novedades };
