import { defineArrayMember, defineField, defineType } from 'sanity'

const imageWithAlt = (
  name: string,
  title: string,
  description?: string,
) =>
  defineField({
    name,
    title,
    type: 'image',
    options: { hotspot: true },
    description,
    fields: [
      defineField({
        name: 'alt',
        title: 'Texto alternativo',
        type: 'string',
        description: 'Describe la imagen para accesibilidad y SEO.',
      }),
    ],
  })

export const project = defineType({
  name: 'project',
  title: 'Proyecto',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'locale',
      title: 'Idioma',
      type: 'string',
      initialValue: 'es',
      options: {
        list: [
          { title: 'Español', value: 'es' },
          { title: 'English', value: 'en' },
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'startDate',
      title: 'Fecha de inicio',
      type: 'date',
      initialValue: () => new Date().toISOString().slice(0, 10),
      description:
        'El sitio ordena los proyectos de esta fecha de más próxima a más lejana. El primero aparece destacado en Inicio.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'endDate',
      title: 'Fecha de fin',
      type: 'date',
      description:
        'Opcional. Cuando pasa esta fecha, el proyecto deja de mostrarse automáticamente. Si lo dejas vacío, permanece visible hasta que lo elimines.',
    }),
    defineField({
      name: 'status',
      title: 'Estado',
      type: 'string',
      description: 'Por ejemplo: Próximamente, Próxima brigada, Campaña navideña.',
      initialValue: 'Próximamente',
    }),
    defineField({
      name: 'location',
      title: 'Ubicación',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Descripción',
      type: 'text',
      rows: 4,
      description:
        'Puedes usar **texto** para poner negritas. Se muestra en el inicio y en el listado.',
      validation: (rule) => rule.required(),
    }),
    imageWithAlt(
      'image',
      'Imagen principal',
      'Foto o cartel del proyecto. Se usa en el inicio y en el listado.',
    ),
    defineField({
      name: 'imageFit',
      title: 'Ajuste de la imagen',
      type: 'string',
      initialValue: 'cover',
      options: {
        layout: 'radio',
        list: [
          { title: 'Cubrir el espacio (fotos)', value: 'cover' },
          { title: 'Contener completa (carteles o logos)', value: 'contain' },
        ],
      },
    }),
    imageWithAlt(
      'logo',
      'Logo o distintivo',
      'Opcional. Se muestra como una insignia sobre la imagen principal.',
    ),
    defineField({
      name: 'gallery',
      title: 'Galería',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Texto alternativo',
              type: 'string',
            }),
          ],
        }),
      ],
      description: 'Opcional. Se muestran hasta cuatro imágenes pequeñas.',
    }),
    defineField({
      name: 'needs',
      title: 'Necesidades del proyecto',
      type: 'array',
      of: [{ type: 'string' }],
      description:
        'Opcional. Lista de apoyos que se muestran en el proyecto destacado del inicio.',
    }),
  ],
  orderings: [
    {
      title: 'Próximos primero',
      name: 'startDateAsc',
      by: [{ field: 'startDate', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'startDate',
      media: 'image',
    },
  },
})
