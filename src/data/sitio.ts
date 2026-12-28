// Datos generales del sitio. Fuente: Guia-Web-FronteraLiving.md y Manual de Marca 2025.
// Los datos de contacto salen de la web actual: confirmar antes de publicar en producción.

// Dónde comprar y Distribuidores se sacaron; las URLs viejas redirigen a Contacto (.htaccess).
// Orden pedido en la presentación "Cambios páginas web 2026".
export const navegacion = [
  { href: '/empresa/', texto: 'Empresa', incluye: [] },
  { href: '/productos/', texto: 'Productos', incluye: ['/living/', '/descanso/', '/hoteleria/'] },
  { href: '/novedades/', texto: 'Novedades', incluye: [] },
  { href: '/contacto/', texto: 'Contacto', incluye: [] },
];

/** Accesos con ícono, a la derecha de la cabecera. Ingresar lleva al portal interno para empleados. */
export const accesos = {
  cv: { href: '/trabaja-con-nosotros/', texto: 'Enviar CV' },
  ingresar: { href: 'https://interno.fronteraliving.com/', texto: 'Ingresar' },
} as const;

export const contacto = {
  direccion: 'Marcos Nicolini 1435, Parque Industrial',
  ciudad: 'San Francisco, Córdoba',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Frontera+Living+San+Francisco+C%C3%B3rdoba',
  comoLlegar: 'https://www.google.com/maps/dir/?api=1&destination=-31.4371009,-62.1258093',
  /** Ubicación de la planta (del link de Google Maps de la web actual). */
  coordenadas: [-31.4371009, -62.1258093] as [number, number],
  telefonos: [
    { texto: '(3564) 445900', href: 'tel:+543564445900' },
    { texto: '(3564) 445955', href: 'tel:+543564445955' },
    { texto: '(3564) 445888', href: 'tel:+543564445888' },
  ],
  rotativas: { texto: '(3564) 431130', href: 'tel:+543564431130' },
  rrhh: '/trabaja-con-nosotros/',
  /** Contacto para proveedores. Por ahora, el teléfono general: cambiar por el mail o interno de Compras cuando lo pasen. */
  proveedores: { texto: '(3564) 445900', href: 'tel:+543564445900' },
} as const;

export const numeros = [
  { valor: '45+', etiqueta: 'años fabricando living' },
  { valor: '27.300', etiqueta: 'm² de predio industrial' },
  { valor: '8.000', etiqueta: 'm² cubiertos' },
  { valor: 'Propio', etiqueta: 'poliéster, nuestro principal insumo' },
] as const;

/** Colores por línea de colchones (manual, pág. 15). Solo para identificar la línea. */
export const lineasDescanso = {
  espuma: { nombre: 'Espuma', color: '#CFC468' },
  soft: { nombre: 'Soft', color: '#65C2CA' },
  spring: { nombre: 'Spring', color: '#B51D21' },
  eps: { nombre: 'EPS', color: '#D86925' },
} as const;

export type LineaDescanso = keyof typeof lineasDescanso;
