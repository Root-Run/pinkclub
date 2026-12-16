// JSON-LD derivado de empresa.ts (anexo técnico §4). Omite lo no confirmado; nunca aggregateRating.
import { EMPRESA, urlBase, type Empresa } from './empresa.ts';

/** El @graph del sitio, o null si no hay dominio: el bloque no se publica antes (I-04). */
export function grafo(e: Empresa = EMPRESA) {
  const url = urlBase(e);
  if (!url) return null;
  const org = `${url}/#organization`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': org, name: e.nombre, url, sameAs: e.redes },
      {
        '@type': 'ProfessionalService',
        '@id': `${url}/#localbusiness`,
        name: e.nombre,
        parentOrganization: { '@id': org },
        url,
        ...(e.telefono && { telephone: e.telefono }),
        ...(e.correo && { email: e.correo }),
        ...(e.descripcion && { description: e.descripcion }),
        address: {
          '@type': 'PostalAddress',
          ...(e.calle && { streetAddress: e.calle }),
          ...(e.codigoPostal && { postalCode: e.codigoPostal }),
          addressLocality: e.ciudad,
          addressRegion: e.estado,
          addressCountry: e.pais,
        },
        openingHoursSpecification: [{
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: e.horario.dias,
          opens: e.horario.abre,
          closes: e.horario.cierra,
        }],
        areaServed: [
          ...e.zonas.map((name) => ({ '@type': 'City', name })),
          { '@type': 'Country', name: 'México' },
        ],
      },
    ],
  };
}

/** Nodo de una página interna (Service, CollectionPage, AboutPage, ContactPage), o null sin dominio. */
export function pagina(tipo: string, nombre: string, ruta: string, e: Empresa = EMPRESA) {
  const url = urlBase(e);
  if (!url) return null;
  const negocio = { '@id': `${url}/#localbusiness` };
  return {
    '@context': 'https://schema.org',
    '@type': tipo,
    name: nombre,
    url: `${url}${ruta}`,
    ...(tipo === 'Service' ? { provider: negocio } : { about: negocio }),
  };
}

export const migas =(url: string, pasos: { nombre: string; ruta: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: pasos.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.nombre, item: `${url}${p.ruta}` })),
});
