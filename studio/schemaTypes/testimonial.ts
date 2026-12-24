import { defineField, defineType } from 'sanity'
import { localeFieldDescription, localeLabel } from '../labels'

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonio',
  type: 'document',
  fields: [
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
      name: 'quote',
      title: 'Testimonio',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'Autor',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Rol o comunidad',
      type: 'string',
      description: 'Por ejemplo: Voluntaria, Miembro de la comunidad, Brigada 2026.',
    }),
    defineField({
      name: 'image',
      title: 'Foto (opcional)',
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
    defineField({
      name: 'order',
      title: 'Orden',
      type: 'number',
      description: 'Los números menores aparecen primero.',
    }),
  ],
  preview: {
    select: {
      title: 'author',
      role: 'role',
      locale: 'locale',
      media: 'image',
    },
    prepare: ({ title, role, locale, media }) => ({
      title,
      subtitle: [role, localeLabel(locale)].filter(Boolean).join(' · '),
      media,
    }),
  },
})
