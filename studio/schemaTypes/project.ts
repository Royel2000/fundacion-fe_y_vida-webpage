import { defineArrayMember, defineField, defineType } from 'sanity'

const isFinished = (document: unknown): boolean => {
  const doc = (document ?? {}) as { completed?: boolean; endDate?: string }
  return Boolean(
    doc.completed ||
      (doc.endDate && doc.endDate < new Date().toISOString().slice(0, 10)),
  )
}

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

const imageList = (
  name: string,
  title: string,
  description?: string,
) =>
  defineField({
    name,
    title,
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
    description,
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
        'El proyecto con la fecha futura más cercana se muestra automáticamente en Inicio como próxima brigada.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'endDate',
      title: 'Fecha de fin',
      type: 'date',
      description:
        'Cuando pasa esta fecha, el proyecto deja de contarse como próximo y pasa a la sección de resultados.',
    }),
    defineField({
      name: 'completed',
      title: 'Proyecto finalizado',
      type: 'boolean',
      initialValue: false,
      description:
        'Márcalo cuando la brigada ya se realizó. Lo saca de próximos proyectos aunque todavía no tengas fecha de fin.',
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
    imageList(
      'gallery',
      'Galería',
      'Opcional. Fotos del proyecto antes o durante la brigada. Se muestran hasta cuatro.',
    ),
    defineField({
      name: 'needs',
      title: 'Necesidades del proyecto',
      type: 'array',
      of: [{ type: 'string' }],
      description:
        'Opcional. Apoyos que se necesitan antes de la brigada. Se muestran mientras el proyecto no está finalizado.',
      hidden: ({ document }) => isFinished(document),
    }),
    defineField({
      name: 'reportDate',
      title: 'Fecha del informe de resultados',
      type: 'date',
      description:
        'Fecha que se muestra junto a los resultados. Si la dejas vacía, se usa la fecha de fin o de inicio.',
    }),
    defineField({
      name: 'results',
      title: 'Resultados',
      type: 'text',
      rows: 6,
      description:
        'Lo que se logró: personas atendidas, entregas, testimonios. Puedes usar **negritas** con **texto**. Al publicarlo aparece en Inicio y en Resultados.',
    }),
    imageList(
      'resultsImages',
      'Fotos de resultados',
      'Opcional. La primera se usa como imagen principal del resultado; el resto forma la galería.',
    ),
    defineField({
      name: 'resourcesUsed',
      title: 'Lo que se usó o donó',
      type: 'array',
      of: [{ type: 'string' }],
      description:
        'Opcional. Recursos usados o donados en la brigada: medicinas, insumos, material entregado. Se muestra en Resultados cuando el proyecto está finalizado. Si lo dejas vacío se muestran las necesidades.',
      hidden: ({ document }) => !isFinished(document),
    }),
    defineField({
      name: 'goalAmount',
      title: 'Meta de recaudación',
      type: 'number',
      description:
        'Monto objetivo de la brigada. Si lo dejas vacío, no se muestra la barra de progreso.',
      validation: (rule) => rule.min(0),
    }),
    defineField({
      name: 'goalCurrency',
      title: 'Moneda de la meta',
      type: 'string',
      initialValue: 'usd',
      options: {
        layout: 'radio',
        list: [
          { title: 'USD', value: 'usd' },
          { title: 'MXN', value: 'mxn' },
        ],
      },
    }),
    defineField({
      name: 'raisedAmount',
      title: 'Monto recaudado',
      type: 'number',
      description: 'Actualízalo manualmente o desde Stripe. Se muestra junto a la meta.',
      validation: (rule) => rule.min(0),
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
