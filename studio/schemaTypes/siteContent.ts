import { defineArrayMember, defineField, defineType } from 'sanity'

const str = (name: string, title: string) => defineField({ name, title, type: 'string' })

const text = (name: string, title: string, rows = 3) =>
  defineField({ name, title, type: 'text', rows })

const obj = (name: string, title: string, fields: any[]) =>
  defineField({
    name,
    title,
    type: 'object',
    fields,
    options: { collapsible: true, collapsed: false },
  })

const strArray = (name: string, title: string) =>
  defineField({ name, title, type: 'array', of: [{ type: 'string' }] })

const list = (name: string, title: string, of: any[]) =>
  defineField({ name, title, type: 'array', of })

const member = (name: string, title: string, fields: any[]) =>
  defineArrayMember({ type: 'object', name, title, fields })

const select = (name: string, title: string, values: string[]) =>
  defineField({
    name,
    title,
    type: 'string',
    options: { list: values },
  })

const pageOptions = [
  { title: 'Inicio', value: 'home' },
  { title: 'Nosotros', value: 'about' },
  { title: 'Programas', value: 'programs' },
  { title: 'Proyectos', value: 'projects' },
  { title: 'Equipo', value: 'team' },
  { title: 'Contacto', value: 'contact' },
  { title: 'Donar', value: 'donate' },
  { title: 'Notas', value: 'notes' },
]

const pageCopy = (name: string, title: string, extra: any[] = []) =>
  obj(name, title, [
    str('eyebrow', 'Eyebrow'),
    str('index', 'Índice'),
    str('headerTitle', 'Título'),
    text('headerDescription', 'Descripción'),
    str('ctaTitle', 'Título del CTA'),
    text('ctaDescription', 'Descripción del CTA'),
    ...extra,
  ])

export const siteContent = defineType({
  name: 'siteContent',
  title: 'Contenido del sitio',
  type: 'document',
  fields: [
    defineField({
      name: 'locale',
      title: 'Idioma',
      type: 'string',
      options: {
        list: [
          { title: 'Español', value: 'es' },
          { title: 'English', value: 'en' },
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),

    obj('site', 'Datos del sitio', [
      str('name', 'Nombre'),
      str('legalName', 'Nombre legal'),
      str('tagline', 'Lema'),
      text('description', 'Descripción'),
      str('email', 'Email'),
      str('phone', 'Teléfono'),
      str('location', 'Ubicación'),
      str('donationUrl', 'URL de donación externa'),
      str('donationProvider', 'Proveedor de donación externa'),
      str('zelleUrl', 'URL de Zelle'),
      str('donationEmail', 'Email para donativos'),
      str('brandSubtitle', 'Subtítulo de marca'),
      obj('social', 'Redes sociales', [
        str('facebook', 'Facebook'),
        str('instagram', 'Instagram'),
        str('youtube', 'YouTube'),
      ]),
      list('navigation', 'Navegación', [
        member('navItem', 'Enlace', [
          str('label', 'Etiqueta'),
          defineField({
            name: 'page',
            title: 'Página',
            type: 'string',
            options: { list: pageOptions },
          }),
        ]),
      ]),
    ]),

    obj(
      'meta',
      'Metadatos por página',
      pageOptions.map((page) =>
        obj(page.value, page.title, [
          str('title', 'Título'),
          text('description', 'Descripción'),
        ]),
      ),
    ),

    obj('common', 'Textos comunes', [
      str('home', 'Inicio'),
      str('contact', 'Contacto'),
      str('donate', 'Donar'),
      str('menuOpen', 'Abrir menú'),
      str('primaryNav', 'Navegación principal'),
      str('breadcrumb', 'Ruta de navegación'),
      str('wantSupport', 'Quiero apoyar'),
      str('seeProjects', 'Ver proyectos'),
      str('supportProgram', 'Apoyar programa'),
      str('waysToDonate', 'Formas de donar'),
      str('donateNow', 'Donar ahora'),
      str('openZelle', 'Abrir Zelle'),
      str('moreInfo', 'Más información'),
      str('volunteer', 'Voluntariado'),
      str('learnMore', 'Saber más'),
      str('email', 'Email'),
      str('location', 'Ubicación'),
      str('beneficiary', 'Beneficiario'),
      str('language', 'Idioma'),
      str('joinUs', 'Únete'),
    ]),

    obj('home', 'Inicio', [
      obj('hero', 'Hero', [
        str('titleTop', 'Título superior'),
        str('titleBottom', 'Título inferior'),
        text('description', 'Descripción'),
        str('primaryCta', 'CTA principal'),
        str('secondaryCta', 'CTA secundario'),
        obj('backgroundVideo', 'Fondo del hero', [
          defineField({
            name: 'source',
            title: 'Tipo de fondo',
            type: 'string',
            initialValue: 'image',
            options: {
              layout: 'radio',
              list: [
                { title: 'Imagen (predeterminada)', value: 'image' },
                { title: 'Video local', value: 'local' },
                { title: 'Video de YouTube', value: 'youtube' },
              ],
            },
          }),
          defineField({
            name: 'localFile',
            title: 'Subir video local',
            type: 'file',
            options: { accept: 'video/*' },
            description:
              'Sube aquí el video desde tu computadora. Se sirve desde el CDN de Sanity. Usa MP4 (H.264) sin audio, 1080p y menos de 10 MB para que cargue rápido.',
          }),
          defineField({
            name: 'localUrl',
            title: 'O escribe la ruta del video',
            type: 'string',
            description:
              'Alternativa al archivo subido: ruta dentro de public/videos, por ejemplo /videos/hero.mp4. Si subes un archivo, tiene prioridad.',
          }),
          defineField({
            name: 'youtubeUrl',
            title: 'Video de YouTube',
            type: 'string',
            description:
              'Pega el enlace normal, corto, embed o Shorts. El video debe ser público o no listado.',
          }),
        ]),
      ]),
      obj('video', 'Video destacado', [
        str('youtubeUrl', 'Video de YouTube'),
      ]),
      obj('about', 'Sobre nosotros', [
        str('eyebrow', 'Eyebrow'),
        str('index', 'Índice'),
        str('title', 'Título'),
        text('description', 'Descripción'),
        text('paragraph', 'Párrafo'),
        str('missionTitle', 'Título de misión'),
        text('mission', 'Misión'),
        str('visionTitle', 'Título de visión'),
        text('vision', 'Visión'),
        str('imageAlt', 'Texto alternativo de imagen'),
        str('imageCaption', 'Pie de imagen'),
        strArray('focus', 'Enfoques'),
        str('processTitle', 'Título del proceso'),
        text('processDescription', 'Descripción del proceso'),
      ]),
      obj('programs', 'Programas', [
        str('eyebrow', 'Eyebrow'),
        str('index', 'Índice'),
        str('title', 'Título'),
        text('description', 'Descripción'),
        str('cardCta', 'CTA de tarjeta'),
        str('imageAltPrefix', 'Prefijo de texto alternativo'),
      ]),
      obj('project', 'Proyecto destacado', [
        str('eyebrow', 'Eyebrow'),
        str('index', 'Índice'),
        str('title', 'Título'),
        text('description', 'Descripción'),
        str('cta', 'CTA'),
        str('badge', 'Etiqueta'),
        str('date', 'Fecha'),
        str('projectTitle', 'Título del proyecto'),
        text('projectDescription', 'Descripción del proyecto'),
        strArray('needs', 'Necesidades'),
        str('donateCta', 'CTA de donación'),
        str('imageAlt', 'Texto alternativo de imagen'),
      ]),
      obj('team', 'Equipo', [
        str('eyebrow', 'Eyebrow'),
        str('index', 'Índice'),
        str('title', 'Título'),
        text('description', 'Descripción'),
        str('imageAltPrefix', 'Prefijo de texto alternativo'),
      ]),
      obj('faq', 'Preguntas frecuentes', [
        str('eyebrow', 'Eyebrow'),
        str('index', 'Índice'),
        str('title', 'Título'),
        text('description', 'Descripción'),
      ]),
      obj('donate', 'Donativos', [
        str('eyebrow', 'Eyebrow'),
        str('title', 'Título'),
        text('description', 'Descripción'),
        str('primaryCta', 'CTA principal'),
        str('secondaryCta', 'CTA secundario'),
        str('secureBefore', 'Texto seguro (antes)'),
        str('secureAfter', 'Texto seguro (después)'),
        str('inKindTitle', 'Título de donativos en especie'),
        text('inKind', 'Donativos en especie'),
        str('volunteerTitle', 'Título de voluntariado'),
        text('volunteer', 'Voluntariado'),
        str('waysTitle', 'Título de formas de ayudar'),
        text('waysDescription', 'Descripción de formas de ayudar'),
      ]),
      obj('upcoming', 'Próximos proyectos', [
        str('eyebrow', 'Eyebrow'),
        str('title', 'Título'),
        str('cta', 'CTA'),
      ]),
    ]),

    obj('pages', 'Páginas', [
      pageCopy('about', 'Nosotros'),
      pageCopy('programs', 'Programas'),
      pageCopy('projects', 'Proyectos'),
      pageCopy('team', 'Equipo'),
      pageCopy('contact', 'Contacto', [
        str('sectionTitle', 'Título de sección'),
        text('sectionDescription', 'Descripción de sección'),
        str('emailLabel', 'Etiqueta de email'),
        str('locationLabel', 'Etiqueta de ubicación'),
        str('donateCta', 'CTA de donación'),
      ]),
      pageCopy('donate', 'Donar', [
        str('onlineEyebrow', 'Eyebrow de donación en línea'),
        str('onlineTitle', 'Título de donación en línea'),
        text('onlineDescription', 'Descripción de donación en línea'),
        str('onlineCta', 'CTA de donación en línea'),
        str('secureBefore', 'Texto seguro (antes)'),
        str('zelleEyebrow', 'Eyebrow de Zelle'),
        str('zelleTitle', 'Título de Zelle'),
        text('zelleDescription', 'Descripción de Zelle'),
        str('beneficiaryLabel', 'Etiqueta de beneficiario'),
        str('beneficiary', 'Beneficiario'),
        str('emailLabel', 'Etiqueta de email'),
        str('zelleCta', 'CTA de Zelle'),
        text('zelleNote', 'Nota de Zelle'),
        str('paypalEyebrow', 'Eyebrow de PayPal'),
        str('paypalTitle', 'Título de PayPal'),
        text('paypalDescription', 'Descripción de PayPal'),
        str('paypalCta', 'CTA de PayPal'),
        text('paypalNote', 'Nota de PayPal'),
        str('helpBefore', 'Texto de ayuda (antes)'),
        str('helpAfter', 'Texto de ayuda (después)'),
      ]),
      pageCopy('notes', 'Notas'),
    ]),

    obj('donationForm', 'Formulario de donativos', [
      str('eyebrow', 'Eyebrow'),
      str('title', 'Título'),
      text('description', 'Descripción'),
      str('oneTime', 'Una vez'),
      str('monthly', 'Mensual'),
      str('frequencyLabel', 'Etiqueta de frecuencia'),
      str('amountLabel', 'Etiqueta de monto'),
      str('customLabel', 'Etiqueta de monto personalizado'),
      str('customPlaceholder', 'Placeholder de monto personalizado'),
      str('currencyLabel', 'Etiqueta de moneda'),
      str('continueCta', 'CTA de continuar'),
      str('processingCta', 'CTA de procesando'),
      str('changeAmount', 'Cambiar monto'),
      str('donateAgain', 'Donar de nuevo'),
      text('secureNote', 'Nota de seguridad'),
      text('monthlyNote', 'Nota de donativo mensual'),
      str('error', 'Error genérico'),
      str('invalidAmount', 'Error de monto inválido'),
      str('configMissing', 'Aviso de configuración faltante'),
      str('successTitle', 'Título de éxito'),
      text('successDescription', 'Descripción de éxito'),
      str('otherWaysEyebrow', 'Eyebrow de otras formas'),
      str('otherWaysTitle', 'Título de otras formas'),
      text('otherWaysDescription', 'Descripción de otras formas'),
    ]),

    obj('footer', 'Footer', [
      text('description', 'Descripción'),
      str('indexTitle', 'Título del índice'),
      str('programsTitle', 'Título de programas'),
      str('contactTitle', 'Título de contacto'),
      strArray('programLinks', 'Enlaces de programas'),
      str('volunteer', 'Voluntariado'),
    ]),

    strArray('values', 'Valores'),

    list('stats', 'Estadísticas', [
      member('stat', 'Estadística', [str('value', 'Valor'), str('label', 'Etiqueta')]),
    ]),

    list('programs', 'Programas', [
      member('program', 'Programa', [
        str('title', 'Título'),
        text('description', 'Descripción'),
        select('icon', 'Icono', ['food', 'education', 'disaster', 'water']),
      ]),
    ]),

    list('team', 'Equipo', [
      member('teamMember', 'Integrante', [
        str('name', 'Nombre'),
        str('role', 'Rol'),
        str('image', 'Ruta de imagen'),
      ]),
    ]),

    list('steps', 'Pasos', [
      member('step', 'Paso', [str('title', 'Título'), text('description', 'Descripción')]),
    ]),

    list('waysToHelp', 'Formas de ayudar', [
      member('wayToHelp', 'Forma de ayudar', [
        str('title', 'Título'),
        text('description', 'Descripción'),
      ]),
    ]),

    list('faqs', 'Preguntas frecuentes', [
      member('faq', 'Pregunta', [
        str('question', 'Pregunta'),
        text('answer', 'Respuesta', 4),
      ]),
    ]),

    obj('history', 'Historia', [
      str('eyebrow', 'Eyebrow'),
      str('title', 'Título'),
      text('intro', 'Introducción'),
      strArray('paragraphs', 'Párrafos'),
      list('milestones', 'Hitos', [
        member('milestone', 'Hito', [str('value', 'Valor'), str('label', 'Etiqueta')]),
      ]),
      obj('together', 'Juntos', [
        str('title', 'Título'),
        str('subtitle', 'Subtítulo'),
      ]),
      text('closing', 'Cierre'),
    ]),

    list('upcomingProjects', 'Próximos proyectos', [
      member('upcomingProject', 'Próximo proyecto', [
        str('title', 'Título'),
        str('location', 'Ubicación'),
        str('status', 'Estado'),
        text('description', 'Descripción'),
        str('image', 'Ruta de imagen'),
        select('imageFit', 'Ajuste de imagen', ['cover', 'contain']),
        str('logo', 'Ruta del logo'),
        strArray('gallery', 'Galería'),
      ]),
    ]),

    list('contactReasons', 'Motivos de contacto', [
      member('contactReason', 'Motivo', [
        str('title', 'Título'),
        text('description', 'Descripción'),
        str('subject', 'Asunto'),
      ]),
    ]),
  ],

  preview: {
    select: {
      title: 'site.name',
      subtitle: 'locale',
    },
  },
})
