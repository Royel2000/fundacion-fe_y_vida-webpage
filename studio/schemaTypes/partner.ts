import { defineField, defineType } from 'sanity'

export const partner = defineType({
  name: 'partner',
  title: 'Aliado',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nombre',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      description:
        'Se muestra pequeño en la sección de aliados. Usa un PNG o SVG con fondo transparente y buena resolución.',
      type: 'image',
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'Sitio web',
      type: 'url',
    }),
    defineField({
      name: 'order',
      title: 'Orden',
      type: 'number',
      description: 'Los números menores aparecen primero.',
    }),
  ],
  preview: {
    select: { title: 'name', media: 'logo' },
    prepare: ({ title, media }) => ({
      title: title || 'Aliado',
      subtitle: 'Aliado',
      media,
    }),
  },
})
