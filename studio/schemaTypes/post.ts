import { defineField, defineType } from 'sanity'
import { locationOptions } from './locations'
import { localeFieldDescription, localeLabel } from '../labels'

export const post = defineType({
  name: 'post',
  title: 'Nota',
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
      description: localeFieldDescription,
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
      name: 'slug',
      title: 'Enlace de la nota (slug)',
      type: 'slug',
      description:
        'Es la parte final de la dirección web de la nota. Se genera automáticamente al escribir el título; normalmente no necesitas cambiarlo.',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Fecha de publicación',
      type: 'date',
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Resumen',
      type: 'text',
      rows: 3,
      description: 'Se muestra en el listado y en los resultados de búsqueda.',
    }),
    defineField({
      name: 'location',
      title: 'Ubicación (opcional)',
      type: 'string',
      description: 'Estado o país de la nota. Se usa para ubicarla en el mapa.',
      options: { list: locationOptions },
    }),
    defineField({
      name: 'coverImage',
      title: 'Imagen de portada',
      description:
        'Opcional, pero recomendada: aparece en el listado de notas, en la página de inicio y al compartir la nota en redes.',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Texto alternativo',
          type: 'string',
          description: 'Describe la imagen para accesibilidad y SEO.',
        }),
      ],
    }),
    defineField({
      name: 'body',
      title: 'Contenido de la nota',
      description:
        'Escribe aquí la nota. Con el botón + puedes agregar títulos, listas, enlaces y citas.',
      type: 'array',
      of: [{ type: 'block' }],
    }),
  ],
  orderings: [
    {
      title: 'Más recientes',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      locale: 'locale',
      publishedAt: 'publishedAt',
      media: 'coverImage',
    },
    prepare: ({ title, locale, publishedAt, media }) => ({
      title,
      subtitle: [localeLabel(locale), publishedAt].filter(Boolean).join(' · '),
      media,
    }),
  },
})
