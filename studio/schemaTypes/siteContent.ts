import { defineArrayMember, defineField, defineType } from 'sanity'

const str = (name: string, title: string) => defineField({ name, title, type: 'string' })

const text = (name: string, title: string, rows = 3) =>
  defineField({ name, title, type: 'text', rows })

const obj = (
  name: string,
  title: string,
  fields: any[],
  options: { description?: string; collapsed?: boolean } = {},
) =>
  defineField({
    name,
    title,
    type: 'object',
    fields,
    description: options.description,
    options: { collapsible: true, collapsed: options.collapsed ?? false },
  })

const strArray = (name: string, title: string, description?: string) =>
  defineField({ name, title, type: 'array', of: [{ type: 'string' }], description })

/** Oculta campos heredados que ya no se muestran en el sitio. */
const hide = (field: any) => ({ ...field, hidden: true })

/** Asigna un campo de nivel superior a una pestaña del documento. */
const inGroup = (field: any, group: string) => ({ ...field, group })

const image = (name: string, title: string, description?: string) =>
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

const imageArray = (name: string, title: string, description?: string) =>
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

const list = (name: string, title: string, of: any[], description?: string) =>
  defineField({ name, title, type: 'array', of, description })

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
  obj(
    name,
    title,
    [
      str('eyebrow', 'Texto pequeño superior'),
      str('index', 'Número de sección (opcional)'),
      str('headerTitle', 'Título de la página'),
      text('headerDescription', 'Descripción de la página'),
      str('ctaTitle', 'Título del bloque final'),
      text('ctaDescription', 'Descripción del bloque final'),
      ...extra,
    ],
    {
      description:
        'Encabezado de esta página y bloque de invitación que aparece al final.',
      collapsed: true,
    },
  )

export const siteContent = defineType({
  name: 'siteContent',
  title: 'Contenido general',
  type: 'document',
  groups: [
    { name: 'general', title: 'Datos generales', default: true },
    { name: 'home', title: 'Inicio' },
    { name: 'pages', title: 'Páginas' },
    { name: 'content', title: 'Programas y equipo' },
    { name: 'history', title: 'Historia' },
  ],
  fields: [
    inGroup(
      defineField({
        name: 'locale',
        title: 'Idioma',
        type: 'string',
        description:
          'Identifica el idioma de este documento. No lo cambies: el sitio en español usa el documento "Contenido general (Español)" y el inglés el suyo.',
        options: {
          list: [
            { title: 'Español', value: 'es' },
            { title: 'English', value: 'en' },
          ],
          layout: 'radio',
        },
        validation: (rule) => rule.required(),
      }),
      'general',
    ),

    inGroup(
      obj(
        'site',
        'Datos generales y logotipos',
        [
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
      image(
        'logo',
        'Logo principal',
        'Aparece en el encabezado y, si no subes un logo claro, también en el pie con filtro blanco. Recomendado: PNG o SVG con fondo transparente.',
      ),
      image(
        'logoLight',
        'Logo para fondo oscuro (opcional)',
        'Se muestra en el pie y en la transición de página. Si lo dejas vacío se usa el logo principal aclarado.',
      ),
          image(
            'ogImage',
            'Imagen al compartir en redes (Open Graph)',
            'Opcional. Se usa al compartir páginas que no tienen imagen propia.',
          ),
          image(
            'favicon',
            'Favicon (opcional)',
            'Icono de la pestaña del navegador. Recomendado: PNG cuadrado de 512×512 o más.',
          ),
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
        ],
        {
          description:
            'Nombre, datos de contacto, logo, favicon y enlaces de redes. El logo aparece en el menú y el pie de página.',
        },
      ),
      'general',
    ),

    inGroup(
      obj(
        'meta',
        'SEO: títulos y descripciones por página',
        pageOptions.map((page) =>
          obj(page.value, page.title, [
            str('title', 'Título'),
            text('description', 'Descripción'),
          ]),
        ),
        {
          description:
            'Es el texto que aparece en Google y al compartir enlaces. Solo cámbialo si necesitas ajustar el SEO.',
          collapsed: true,
        },
      ),
      'general',
    ),

    inGroup(
      obj(
        'common',
        'Textos comunes (menú y botones)',
        [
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
        ],
        {
          description:
            'Etiquetas que se repiten en el menú y en varios botones del sitio.',
          collapsed: true,
        },
      ),
      'general',
    ),

    inGroup(
      obj(
        'home',
        'Contenido de la página de Inicio',
        [
          obj(
            'hero',
            'Portada principal (primera sección)',
            [
              str('titleTop', 'Título superior'),
              str('titleBottom', 'Título inferior'),
              text('description', 'Descripción'),
              str('primaryCta', 'Texto del botón principal'),
              str('secondaryCta', 'Texto del botón secundario'),
              image(
                'backgroundImage',
                'Imagen de fondo de la portada',
                'Opcional. Si no subes una, se usa la imagen local de respaldo. También se usa como póster si eliges un video.',
              ),
              obj(
                'backgroundVideo',
                'Fondo animado (opcional)',
                [
                  defineField({
                    name: 'source',
                    title: 'Tipo de fondo',
                    type: 'string',
                    description:
                      'Elige "Imagen" para usar la imagen de arriba. Si eliges video, la imagen de arriba se usa como póster mientras carga.',
                    initialValue: 'image',
                    options: {
                      layout: 'radio',
                      list: [
                        { title: 'Imagen (predeterminada)', value: 'image' },
                        { title: 'Video subido', value: 'local' },
                        { title: 'Video de YouTube', value: 'youtube' },
                      ],
                    },
                  }),
                  defineField({
                    name: 'localFile',
                    title: 'Subir video',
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
                    title: 'Enlace de YouTube',
                    type: 'string',
                    description:
                      'Pega el enlace normal, corto, embed o Shorts. El video debe ser público o no listado.',
                  }),
                ],
                { collapsed: true },
              ),
            ],
            {
              description: 'Es lo primero que se ve al entrar a Inicio.',
              collapsed: true,
            },
          ),
          obj(
            'video',
            'Video destacado (YouTube)',
            [str('youtubeUrl', 'Enlace de YouTube')],
            {
              description:
                'Video largo que aparece debajo de la galería de fotos. Déjalo vacío para ocultar la sección.',
              collapsed: true,
            },
          ),
          obj(
            'about',
            'Sobre nosotros (Inicio)',
            [
              str('eyebrow', 'Texto pequeño superior'),
              str('title', 'Título'),
              text('paragraph', 'Párrafo'),
              str('imageAlt', 'Texto alternativo de la imagen principal'),
              image(
                'image',
                'Imagen principal',
                'Imagen grande de la sección Sobre nosotros en Inicio.',
              ),
              imageArray(
                'gallery',
                'Imágenes secundarias',
                'Hasta dos imágenes pequeñas debajo de la principal. Si están vacías se usan las imágenes locales.',
              ),
              hide(str('index', 'Número de sección (opcional)')),
              hide(text('description', 'Descripción')),
              hide(str('missionTitle', 'Título de misión')),
              hide(text('mission', 'Misión')),
              hide(str('visionTitle', 'Título de visión')),
              hide(text('vision', 'Visión')),
              hide(str('imageCaption', 'Pie de imagen')),
              hide(strArray('focus', 'Enfoques')),
              hide(str('processTitle', 'Título del proceso')),
              hide(text('processDescription', 'Descripción del proceso')),
            ],
            {
              description:
                'Texto e imágenes de la sección "Nosotros" que aparece en la página de Inicio.',
              collapsed: true,
            },
          ),
          obj(
            'programs',
            'Programas en Inicio (textos)',
            [
              str('eyebrow', 'Texto pequeño superior'),
              str('index', 'Número de sección (opcional)'),
              str('title', 'Título'),
              text('description', 'Descripción'),
              str('cardCta', 'Texto del botón de cada tarjeta'),
              str('imageAltPrefix', 'Prefijo de texto alternativo de las imágenes'),
            ],
            {
              description:
                'Encabezado de la sección de programas en Inicio. Las imágenes y descripciones de cada programa se editan en la pestaña "Programas y equipo".',
              collapsed: true,
            },
          ),
          obj(
            'project',
            'Proyecto destacado (respaldo)',
            [
              str('eyebrow', 'Texto pequeño superior'),
              str('index', 'Número de sección (opcional)'),
              str('title', 'Título'),
              text('description', 'Descripción'),
              str('cta', 'Texto del botón'),
              str('badge', 'Etiqueta'),
              str('date', 'Fecha'),
              str('projectTitle', 'Título del proyecto'),
              text('projectDescription', 'Descripción del proyecto'),
              strArray('needs', 'Necesidades'),
              str('donateCta', 'Texto del botón de donar'),
              str('imageAlt', 'Texto alternativo de la imagen'),
              image(
                'image',
                'Imagen de respaldo',
                'Se usa en la tarjeta de proyecto destacado cuando aún no hay proyectos publicados en Sanity.',
              ),
            ],
            {
              description:
                'Solo se muestra si aún no publicas ningún proyecto. Cuando publicas un proyecto, el sitio usa automáticamente sus datos e imágenes.',
              collapsed: true,
            },
          ),
          obj(
            'team',
            'Equipo (texto alternativo)',
            [
              str('imageAltPrefix', 'Prefijo de texto alternativo de las fotos'),
              hide(str('eyebrow', 'Texto pequeño superior')),
              hide(str('index', 'Número de sección (opcional)')),
              hide(str('title', 'Título')),
              hide(text('description', 'Descripción')),
            ],
            {
              description:
                'Solo se usa para describir las fotos cuando no tienen texto alternativo propio. Nombres y fotos se editan en la pestaña "Programas y equipo".',
              collapsed: true,
            },
          ),
          obj(
            'faq',
            'Preguntas frecuentes (encabezado)',
            [
              str('eyebrow', 'Texto pequeño superior'),
              str('index', 'Número de sección (opcional)'),
              str('title', 'Título'),
              text('description', 'Descripción'),
            ],
            {
              description:
                'Encabezado de la sección de preguntas. Las preguntas y respuestas se editan en la pestaña "Programas y equipo".',
              collapsed: true,
            },
          ),
          obj(
            'donate',
            'Donativos en Inicio',
            [
              str('eyebrow', 'Texto pequeño superior'),
              str('title', 'Título'),
              text('description', 'Descripción'),
              str('primaryCta', 'Texto del botón principal'),
              str('secondaryCta', 'Texto del botón secundario'),
              str('secureBefore', 'Texto seguro (antes)'),
              str('secureAfter', 'Texto seguro (después)'),
              str('inKindTitle', 'Título de donativos en especie'),
              text('inKind', 'Donativos en especie'),
              str('volunteerTitle', 'Título de voluntariado'),
              text('volunteer', 'Voluntariado'),
              str('waysTitle', 'Título de formas de ayudar'),
              text('waysDescription', 'Descripción de formas de ayudar'),
            ],
            {
              description:
                'Bloque de donativos de Inicio y encabezado de "Formas de ayudar" en Nosotros.',
              collapsed: true,
            },
          ),
          hide(
            obj('upcoming', 'Próximos proyectos (heredado)', [
              str('eyebrow', 'Texto pequeño superior'),
              str('title', 'Título'),
              str('cta', 'Texto del botón'),
            ]),
          ),
        ],
        {
          description:
            'Textos e imágenes de cada sección de la página de Inicio. Abre solo la sección que quieras cambiar.',
        },
      ),
      'home',
    ),

    inGroup(
      obj(
        'pages',
        'Cabeceras de páginas',
        [
          pageCopy('about', 'Nosotros'),
          pageCopy('programs', 'Programas'),
          pageCopy('projects', 'Proyectos'),
          pageCopy('team', 'Equipo'),
          pageCopy('contact', 'Contacto', [
            str('sectionTitle', 'Título de sección'),
            text('sectionDescription', 'Descripción de sección'),
            str('emailLabel', 'Etiqueta de email'),
            str('locationLabel', 'Etiqueta de ubicación'),
            str('donateCta', 'Texto del botón de donar'),
          ]),
          pageCopy('donate', 'Donar', [
            str('onlineEyebrow', 'Texto pequeño superior (donación en línea)'),
            str('onlineTitle', 'Título de donación en línea'),
            text('onlineDescription', 'Descripción de donación en línea'),
            str('onlineCta', 'Texto del botón de donación en línea'),
            str('secureBefore', 'Texto seguro (antes)'),
            str('zelleEyebrow', 'Texto pequeño superior (Zelle)'),
            str('zelleTitle', 'Título de Zelle'),
            text('zelleDescription', 'Descripción de Zelle'),
            str('beneficiaryLabel', 'Etiqueta de beneficiario'),
            str('beneficiary', 'Beneficiario'),
            str('emailLabel', 'Etiqueta de email'),
            str('zelleCta', 'Texto del botón de Zelle'),
            text('zelleNote', 'Nota de Zelle'),
            str('paypalEyebrow', 'Texto pequeño superior (PayPal)'),
            str('paypalTitle', 'Título de PayPal'),
            text('paypalDescription', 'Descripción de PayPal'),
            str('paypalCta', 'Texto del botón de PayPal'),
            text('paypalNote', 'Nota de PayPal'),
            str('helpBefore', 'Texto de ayuda (antes)'),
            str('helpAfter', 'Texto de ayuda (después)'),
          ]),
          pageCopy('notes', 'Notas'),
        ],
        {
          description:
            'Títulos, textos y botones de la parte superior de cada página interior.',
        },
      ),
      'pages',
    ),

    inGroup(
      obj(
        'donationForm',
        'Formulario de donativos',
        [
          str('eyebrow', 'Texto pequeño superior'),
          str('title', 'Título'),
          text('description', 'Descripción'),
          str('oneTime', 'Una vez'),
          str('monthly', 'Mensual'),
          str('frequencyLabel', 'Etiqueta de frecuencia'),
          str('amountLabel', 'Etiqueta de monto'),
          str('customLabel', 'Etiqueta de monto personalizado'),
          str('customPlaceholder', 'Texto de ayuda del monto personalizado'),
          str('currencyLabel', 'Etiqueta de moneda'),
          str('continueCta', 'Texto del botón para continuar'),
          str('processingCta', 'Texto mientras se procesa'),
          str('changeAmount', 'Cambiar monto'),
          str('donateAgain', 'Donar de nuevo'),
          text('secureNote', 'Nota de seguridad'),
          text('monthlyNote', 'Nota de donativo mensual'),
          str('error', 'Mensaje de error general'),
          str('invalidAmount', 'Mensaje de monto inválido'),
          str('configMissing', 'Aviso de configuración faltante'),
          str('successTitle', 'Título de éxito'),
          text('successDescription', 'Descripción de éxito'),
          str('otherWaysEyebrow', 'Texto pequeño superior (otras formas)'),
          str('otherWaysTitle', 'Título de otras formas de donar'),
          text('otherWaysDescription', 'Descripción de otras formas de donar'),
        ],
        {
          description:
            'Textos del formulario para donar en línea y mensajes de confirmación o error. Normalmente no necesitas cambiarlos.',
          collapsed: true,
        },
      ),
      'general',
    ),

    inGroup(
      obj(
        'footer',
        'Pie de página',
        [
          text('description', 'Descripción'),
          str('indexTitle', 'Título del índice'),
          str('programsTitle', 'Título de programas'),
          str('contactTitle', 'Título de contacto'),
          strArray('programLinks', 'Enlaces de programas'),
          str('volunteer', 'Voluntariado'),
        ],
        {
          description: 'Textos y enlaces que aparecen al final de todas las páginas.',
          collapsed: true,
        },
      ),
      'general',
    ),

    inGroup(
      strArray(
        'values',
        'Valores (cinta de la portada)',
        'Palabras que se desplazan en la parte inferior de la portada de Inicio.',
      ),
      'content',
    ),

    hide(
      list('stats', 'Estadísticas (heredado)', [
        member('stat', 'Estadística', [str('value', 'Valor'), str('label', 'Etiqueta')]),
      ]),
    ),

    inGroup(
      list(
        'programs',
        'Programas',
        [
          member('program', 'Programa', [
            str('title', 'Nombre del programa'),
            text('description', 'Descripción'),
            select('icon', 'Ícono', ['food', 'education', 'disaster', 'water']),
            image(
              'image',
              'Imagen del programa',
              'Se muestra en las tarjetas de Inicio y de la página Programas. Si la dejas vacía se usa la imagen local actual.',
            ),
          ]),
        ],
        'Cada programa se muestra en Inicio y en la página Programas con su imagen, nombre y descripción.',
      ),
      'content',
    ),

    inGroup(
      list(
        'team',
        'Equipo (personas)',
        [
          member('teamMember', 'Integrante', [
            str('name', 'Nombre'),
            str('role', 'Rol o cargo'),
            image('photo', 'Foto', 'Retrato del integrante. Se muestra en vertical (4:5).'),
            defineField({
              name: 'image',
              title: 'Ruta local de respaldo',
              type: 'string',
              hidden: true,
            }),
          ]),
        ],
        'Nombres, roles y fotos que aparecen en la página Equipo.',
      ),
      'content',
    ),

    hide(
      list('steps', 'Pasos / cómo trabajamos (heredado)', [
        member('step', 'Paso', [str('title', 'Título'), text('description', 'Descripción')]),
      ]),
    ),

    inGroup(
      list(
        'waysToHelp',
        'Formas de ayudar',
        [
          member('wayToHelp', 'Forma de ayudar', [
            str('title', 'Título'),
            text('description', 'Descripción'),
          ]),
        ],
        'Tarjetas que se muestran en la página Nosotros.',
      ),
      'content',
    ),

    inGroup(
      list(
        'faqs',
        'Preguntas frecuentes (lista)',
        [
          member('faq', 'Pregunta', [
            str('question', 'Pregunta'),
            text('answer', 'Respuesta', 4),
          ]),
        ],
        'Preguntas y respuestas que aparecen al final de la página de Contacto.',
      ),
      'content',
    ),

    inGroup(
      obj(
        'history',
        'Historia (página Nosotros)',
        [
          str('eyebrow', 'Texto pequeño superior'),
          str('title', 'Título'),
          text('intro', 'Introducción'),
          strArray('paragraphs', 'Párrafos'),
          imageArray(
            'images',
            'Imágenes de historia',
            'Orden: 1) imagen principal, 2) y 3) cuadradas, 4) panorámica. Las que falten usan la imagen local de respaldo.',
          ),
          list('milestones', 'Cifras destacadas', [
            member('milestone', 'Cifra', [
              str('value', 'Número o dato'),
              str('label', 'Texto descriptivo'),
            ]),
          ]),
          obj('together', 'Recuadro destacado', [
            str('title', 'Título'),
            str('subtitle', 'Subtítulo'),
          ]),
          text('closing', 'Frase final'),
        ],
        {
          description:
            'Historia de la fundación, imágenes y cifras que aparecen en la página Nosotros.',
          collapsed: true,
        },
      ),
      'history',
    ),

    hide(
      list('upcomingProjects', 'Próximos proyectos (heredado)', [
        member('upcomingProject', 'Próximo proyecto', [
          str('title', 'Título'),
          str('location', 'Ubicación'),
          str('status', 'Estado'),
          text('description', 'Descripción'),
          image('imageFile', 'Imagen principal'),
          select('imageFit', 'Ajuste de imagen', ['cover', 'contain']),
          image('logoFile', 'Logo o distintivo'),
          imageArray('galleryFiles', 'Galería'),
          defineField({
            name: 'image',
            title: 'Ruta local de imagen (respaldo)',
            type: 'string',
            hidden: true,
          }),
          defineField({
            name: 'logo',
            title: 'Ruta local del logo (respaldo)',
            type: 'string',
            hidden: true,
          }),
          defineField({
            name: 'gallery',
            title: 'Rutas locales de galería (respaldo)',
            type: 'array',
            of: [{ type: 'string' }],
            hidden: true,
          }),
        ]),
      ]),
    ),

    inGroup(
      list(
        'contactReasons',
        'Motivos de contacto',
        [
          member('contactReason', 'Motivo', [
            str('title', 'Título'),
            text('description', 'Descripción'),
            str('subject', 'Asunto del correo'),
          ]),
        ],
        'Tarjetas que se muestran en la página de Contacto.',
      ),
      'pages',
    ),
  ],

  preview: {
    select: {
      title: 'site.name',
      locale: 'locale',
    },
    prepare: ({ title, locale }) => ({
      title: title || 'Contenido general',
      subtitle: locale === 'en' ? 'English' : 'Español',
    }),
  },
})
