// La arquitectura de la auditoría (anexo técnico §3). /portafolio/<caso> se agrega por caso real, no antes.
// Cada servicio responde a una línea de negocio del manifiesto, con su geografía.
export const SERVICIOS = [
  {
    slug: 'branding',
    nombre: 'Branding',
    h1: 'Branding e identidad para marcas femeninas',
    descripcion: 'Branding e identidad de marca para emprendedoras que lanzan o renuevan su marca, desde Veracruz para todo México.',
  },
  {
    slug: 'contenido',
    nombre: 'Contenido para redes',
    h1: 'Creación de contenido para redes sociales, incluido video',
    descripcion: 'Contenido constante para Instagram y redes sociales, con foto y video, para negocios de todo México.',
  },
  {
    slug: 'fotografia',
    nombre: 'Fotografía',
    h1: 'Fotografía de marca y producto en Veracruz',
    descripcion: 'Sesiones de fotografía de marca y de producto en Veracruz y Boca del Río.',
  },
] as const;

export const NAVEGACION = [
  ...SERVICIOS.map((s) => ({ ruta: `/servicios/${s.slug}`, nombre: s.nombre })),
  { ruta: '/portafolio', nombre: 'Portafolio' },
  { ruta: '/nosotras', nombre: 'Nosotras' },
  { ruta: '/contacto', nombre: 'Contacto' },
];
