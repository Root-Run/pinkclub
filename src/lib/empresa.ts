// FUENTE ÚNICA de los datos de la empresa. Ningún componente escribe un correo, teléfono o dirección a mano.
// Lo que falta confirmar es POR_CONFIRMAR: se omite del schema, se oculta en la página y bloquea `prepublicar`.
// Origen: anexo técnico de la auditoría §4, «Campos sin confirmar».
export const POR_CONFIRMAR = null;
type Dato<T> = T | typeof POR_CONFIRMAR;

export const EMPRESA = {
  // Debe coincidir con el Perfil de Negocio (hoy dice otra cosa: I-01 va antes de publicar).
  nombre: 'Pink Club Studio',
  dominio: POR_CONFIRMAR as Dato<string>, // sin dominio no se publica el JSON-LD ni el canónico
  telefono: '+522291116763' as Dato<string>, // E.164
  correo: POR_CONFIRMAR as Dato<string>,
  ciudad: 'Veracruz',
  estado: 'Veracruz',
  pais: 'MX',
  calle: POR_CONFIRMAR as Dato<string>,
  codigoPostal: POR_CONFIRMAR as Dato<string>,
  horario: { dias: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], abre: '09:00', cierra: '16:00' },
  horarioVisible: 'Lunes a viernes, 9:00 a 16:00',
  zonas: ['Veracruz', 'Boca del Río'],
  descripcion: POR_CONFIRMAR as Dato<string>, // se redacta con el cliente; igual a la del Perfil de Negocio
  redes: ['https://www.instagram.com/pinkclubstudio'], // TikTok y Pinterest: POR_CONFIRMAR, no se agregan
} as const;

export type Empresa = typeof EMPRESA;

export const telHref = (e164: string) => `tel:${e164}`;
/** «+52 229 111 6763». Solo +52 y 10 dígitos; cualquier otro formato vuelve igual. */
export const telefonoVisible = (e164: string) => e164.replace(/^\+52(\d{3})(\d{3})(\d{4})$/, '+52 $1 $2 $3');
export const correoHref = (correo: string) => `mailto:${correo}`;
export const urlBase = (e: Empresa = EMPRESA) => (e.dominio ? `https://${e.dominio}` : null);

export const pendientes = (e: Empresa = EMPRESA) =>
  (['dominio', 'telefono', 'correo', 'calle', 'codigoPostal', 'descripcion'] as const).filter((k) => e[k] === POR_CONFIRMAR);
