import type {StructureResolver} from 'sanity/structure'

/**
 * Menú lateral del Studio, ordenado y en español para editores externos.
 * Los documentos de contenido general tienen un acceso directo por idioma.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Panel de contenido')
    .items([
      S.listItem()
        .title('Contenido general (Español)')
        .id('site-content-es')
        .child(
          S.document()
            .schemaType('siteContent')
            .documentId('siteContent-es')
            .title('Contenido general (Español)'),
        ),
      S.listItem()
        .title('Contenido general (English)')
        .id('site-content-en')
        .child(
          S.document()
            .schemaType('siteContent')
            .documentId('siteContent-en')
            .title('Contenido general (English)'),
        ),
      S.divider(),
      S.documentTypeListItem('project').title('Proyectos'),
      S.documentTypeListItem('post').title('Notas'),
      S.documentTypeListItem('testimonial').title('Testimonios'),
      S.documentTypeListItem('partner').title('Aliados'),
    ])
