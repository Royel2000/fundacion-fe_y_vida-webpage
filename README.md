# Fundación Fe y Vida

Sitio web de la Fundación Fe y Vida — **Fe en Cristo, vida para el mundo**.
Construido con **Astro 7**, **Tailwind CSS 4** y desplegable en **Vercel**.

## Comandos

```bash
npm install        # instalar dependencias
npm run dev        # localhost:4321
npm run build      # genera ./dist/ y .vercel/output/
npm run preview    # previsualizar build
npm run check      # validar tipos y componentes Astro
```

## Lo que falta configurar de tu parte (cuentas y vinculaciones)

El código ya está listo. Lo que sigue depende de cuentas, dominios y decisiones
de la fundación, así que **no se puede dejar escrito en el repositorio**. Las
claves y tokens van en `.env` (local) y en **Vercel → Settings → Environment
Variables**; nunca en GitHub.

Ya está resuelto en el código: rutas e idiomas, formulario de Stripe, botón de
PayPal (se activa con variables), SEO/hreflang, sitemap y build para Vercel. No
necesitas CLABE para cobrar con tarjeta o wallets; solo para una transferencia
SPEI manual.

### Orden recomendado

1. Stripe en modo de prueba → probar `/donar`.
2. Vercel + dominio → confirmar HTTPS y rutas.
3. Stripe en modo real → hacer un donativo real pequeño.
4. PayPal (opcional) → crear botón y variables.
5. Sanity (opcional) → panel de publicaciones.
6. Legal, correo y conciliación.

### 1. Stripe — donativos con tarjeta (obligatorio)

- [ ] Crear la cuenta en **Stripe Estados Unidos** con los datos legales de la fundación.
- [ ] Completar la verificación: representante, dirección, banco de depósito y datos fiscales.
- [ ] Copiar las claves de prueba y pegarlas en `.env` y en Vercel.
- [ ] En **Settings → Payment methods**, activar tarjetas, Apple Pay, Google Pay y Link.
- [ ] Registrar `feyvidafundacion.org` en **Settings → Payment methods → Apple Pay**.
- [ ] Confirmar que **MXN** esté habilitado y revisar la conversión/liquidación en USD.
- [ ] Al terminar las pruebas, activar la cuenta y cambiar a las claves reales (`sk_live_...`, `pk_live_...`).
- [ ] Opcional: webhook para guardar donativos y enviar recibos (aún no implementado).
- [ ] Opcional: personalizar recibo, logo y correo de soporte en Stripe.

### 2. PayPal — alternativa (opcional)

- [ ] Crear una cuenta **PayPal Business** a nombre de la fundación.
- [ ] Verificar el negocio y la cuenta bancaria.
- [ ] Solicitar la **tarifa de caridad confirmada** si aplica (1.99% + $0.49 en vez de 2.89% + $0.49; requiere 501(c)(3) de EE. UU. o equivalente).
- [ ] Crear uno o dos botones en <https://www.paypal.com/donate/buttons> (USD y/o MXN, con recurrente si se quiere).
- [ ] Copiar los `hosted_button_id` a las variables `PUBLIC_PAYPAL_*`.
- [ ] Confirmar que la moneda MXN esté disponible en la cuenta si se usará ese botón.

### 3. Sanity — panel de publicaciones (opcional)

- [ ] Crear el proyecto en <https://www.sanity.io> (el plan Free alcanza para una persona; el panel siempre pide login).
- [ ] Crear el dataset `production`.
- [x] Definir los esquemas de contenido, notas y proyectos, y montar el Studio.
- [ ] Invitar a las personas que editarán; cada una entra con su propia cuenta.
- [ ] Configurar CORS para el dominio del sitio.
- [ ] Agregar `SANITY_PROJECT_ID` y `SANITY_DATASET` (y `SANITY_READ_TOKEN` si el dataset es privado).
- [x] Crear un webhook Sanity → Vercel para reconstruir al publicar.
- [ ] Decidir si el contenido general se queda en los archivos locales o se migra al panel.

### 4. Vercel y dominio (obligatorio)

- [ ] Subir el proyecto a GitHub/GitLab (hoy la carpeta no es un repositorio git).
- [ ] Importar el proyecto en Vercel con framework **Astro**, build `npm run build` y output vacío.
- [ ] Agregar todas las variables de entorno para **Production** y **Preview**.
- [ ] Conectar `feyvidafundacion.org` y `www.feyvidafundacion.org`; actualizar el DNS en el registrador.
- [ ] Confirmar HTTPS y que el dominio coincida con `astro.config.mjs`, `robots.txt` y Apple Pay.
- [ ] Revisar la protección de despliegues de Preview para no bloquear pruebas de pago.
- [ ] Volver a desplegar cada vez que cambien variables `PUBLIC_*` (entran en el build).

### 5. Correo, Zelle y redes

- [x] Confirmar el correo público en `site.email`: `info@feyvidafundacion.com` (oficial para información y contacto).
- [x] Confirmar el correo de Zelle en `donationEmail`: `info@feyvidafundacion.com` (mismo correo oficial).
- [ ] Verificar que la cuenta Zelle esté a nombre de **FE Y VIDA FUNDACION**.
- [ ] Confirmar que la campaña de WhyDonate en `donationUrl` siga activa.
- [ ] Completar `site.social` (Facebook, Instagram, YouTube) y `site.phone`; hoy están vacíos.
- [ ] Configurar SPF, DKIM y DMARC del dominio para que lleguen los avisos de Stripe/PayPal.

### 6. Legal y operación

- [ ] Publicar aviso de privacidad y términos (hoy no existen).
- [ ] Definir política de reembolsos y cancelación de donativos mensuales.
- [ ] Definir cómo se emiten recibos/deductibilidad en México (CFDI) y quién los envía.
- [ ] Definir la cuenta bancaria que recibe los fondos y quién concilia Stripe/PayPal/Zelle.
- [ ] Revisar obligaciones fiscales por recibir USD y MXN.

### Variables de entorno

| Variable | Para qué | Quién la usa | ¿Obligatoria? |
| --- | --- | --- | --- |
| `STRIPE_SECRET_KEY` | Crear sesiones de Checkout y validar webhooks | Endpoint serverless | Sí, para Stripe |
| `PUBLIC_STRIPE_PUBLISHABLE_KEY` | Cargar Stripe en el navegador | Build + navegador | Sí, para Stripe |
| `STRIPE_WEBHOOK_SECRET` | Verificar la firma del webhook de Stripe | Endpoint serverless | Sí, para webhook |
| `PUBLIC_PAYPAL_HOSTED_BUTTON_ID_USD` | Botón PayPal en USD | Build | No |
| `PUBLIC_PAYPAL_HOSTED_BUTTON_ID_MXN` | Botón PayPal en MXN | Build | No |
| `PUBLIC_PAYPAL_HOSTED_BUTTON_ID` | Un solo botón PayPal | Build | No |
| `SANITY_PROJECT_ID` | Leer contenido remoto | Build | No |
| `SANITY_DATASET` | Dataset de Sanity | Build | No |
| `SANITY_API_VERSION` | Versión de la API | Build | No |
| `SANITY_READ_TOKEN` | Leer datasets privados | Build | No |
| `RESEND_API_KEY` | Suscripciones de la newsletter | Endpoint serverless | No |
| `RESEND_AUDIENCE_ID` | Audiencia de Resend | Endpoint serverless | No |

`STRIPE_SECRET_KEY` **nunca** debe llevar el prefijo `PUBLIC_`.

## Estructura

```
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── images/og-image.jpg
└── src/
    ├── assets/
    │   ├── global.css      # Tailwind 4 + tema, contenedor, secciones y marquee
    │   ├── images/         # hero, programas, historia, proyectos y equipo (JPEG fuente)
    │   └── originals/      # AVIF originales (no se publican)
    ├── data/content/       # contenido por idioma: es, en + tipos
    ├── lib/
    │   ├── i18n.ts         # locales, rutas, detección y enlaces alternos
    │   ├── donations.ts    # montos, monedas, límites y textos del donativo
    │   └── sanity.ts       # integración opcional con Sanity
    ├── layouts/
    │   ├── Layout.astro    # HTML, SEO, hreflang, Analytics y transición
    │   └── SitePage.astro  # composición de cada página según locale y pageKey
    ├── components/
    │   ├── Navbar.astro
    │   ├── LanguageSwitcher.astro
    │   ├── Hero.astro       # hero editorial + marquee de valores
    │   ├── About.astro      # misión, visión y enfoque
    │   ├── Programs.astro   # alimento, educación, desastres y agua
    │   ├── Project.astro    # próximo proyecto / brigada
    │   ├── History.astro    # historia y trayectoria de la fundación
    │   ├── UpcomingProjects.astro
    │   ├── Team.astro
    │   ├── FAQ.astro        # acordeón nativo con <details>
    │   ├── Contact.astro
    │   ├── DonationForm.astro # donativo nativo con Stripe (montos, moneda, mensual)
    │   ├── DonationOptions.astro
    │   ├── Donate.astro
    │   ├── PageHeader.astro
    │   ├── PageCTA.astro
    │   ├── Footer.astro     # columnas + wordmark grande
    │   └── SectionHeading.astro
    └── pages/
        ├── index.astro      # /
        ├── nosotros.astro   # /nosotros
        ├── programas.astro  # /programas
        ├── proyectos.astro  # /proyectos
        ├── equipo.astro     # /equipo
        ├── contacto.astro   # /contacto
        ├── donar.astro      # /donar
        ├── api/
        │   └── create-donation-session.ts # sesión embebida de Stripe (serverless)
        └── [lang]/
            ├── index.astro  # /en
            └── [page].astro # /en/about, /en/programs...
```

Las páginas en español son envoltorios de `SitePage.astro`; las rutas de los
demás idiomas se generan con `getStaticPaths` a partir de `src/lib/i18n.ts`.

## Idiomas y rutas

Idiomas disponibles: **es** (por defecto) y **en**. El español vive en la raíz
y el inglés lleva prefijo `/en`:

| Página   | Español      | English         |
| -------- | ------------ | --------------- |
| Inicio   | `/`          | `/en`           |
| Nosotros | `/nosotros`  | `/en/about`     |
| Programas| `/programas` | `/en/programs`  |
| Proyectos| `/proyectos` | `/en/projects`  |
| Equipo   | `/equipo`    | `/en/team`      |
| Contacto | `/contacto`  | `/en/contact`   |
| Donar    | `/donar`     | `/en/donate`    |

El selector de idioma del navbar enlaza a la misma página en cada locale y
`Layout.astro` emite `hreflang`, `canonical` y `x-default`.

Para añadir o cambiar un idioma:

1. Crea/edita su archivo en `src/data/content/` (`satisfies SiteContent`).
2. Añade el locale y sus rutas en `src/data/content/types.ts` y `src/lib/i18n.ts`.
3. Regístralo en `src/data/content/index.ts` y en `localeLabels` / `htmlLang`.

## Contenido y personalización

- **Textos, enlaces, equipo y estadísticas:** `src/data/content/<locale>.ts`.
  Cada archivo contiene el sitio completo: navegación, metadatos SEO, textos
  comunes, home, páginas, footer, valores, programas, equipo, pasos, formas de
  ayudar, FAQs, historia y proyectos.
- **Colores y tipografía:** bloque `@theme` en `src/assets/global.css`
  - `olive` = **#295c87** (color principal)
  - `forest` = #12304a · `sand` = #e6eef5 · `cream` = #f8fafc · `ink` = #13232f
- **Imágenes:** todas se importan desde `src/assets/images/` y usan el componente
  `<Image />` de `astro:assets`, que genera versiones optimizadas y `srcset`
  responsive. Los archivos fuente están en **JPEG**:
  - Hero: `src/assets/images/Hero.jpg`
  - Programas: `src/assets/images/programs/*.jpg` (se asignan por `icon` en
    `Programs.astro`)
  - Directiva: `src/assets/images/team/*.jpg` (se asignan desde `team` en cada
    archivo de contenido y se muestran en cards 4:5)
  - Historia: `src/assets/images/history/*.jpg`
  - Proyectos: `src/assets/images/projects/*.jpg`, `sonrisas.png` y `gran-regalo.png`
- **Reemplazar imágenes:** sustituye el `.jpg` manteniendo el nombre. Para las
  tarjetas de programas se recomienda 800×500 o mayor (16:10); el hero, horizontal
  y nítido.
- **Originales:** los AVIF originales están en `src/assets/originals/` y no se
  publican en el deploy.
- **Open Graph:** `public/images/og-image.jpg`.
- **Correo de contacto:** `site.email` en cada archivo de contenido.
- **Donaciones:** el donativo principal se procesa con **Stripe** dentro del
  sitio (`/donar`). Los montos, monedas y límites viven en `src/lib/donations.ts`;
  los textos, en `donationForm` de cada archivo de contenido. WhyDonate, Zelle y
  PayPal siguen disponibles como métodos alternativos mediante `donationUrl`,
  `zelleUrl`, `donationEmail` y las variables `PUBLIC_PAYPAL_*`.

### Negritas dentro de un párrafo

Los campos de texto permiten resaltar palabras con la sintaxis `**texto**`:

```text
Trabajamos de la mano con **voluntarios, iglesias y colaboradores**
para que cada aportación se convierta en una oportunidad de servir.
```

Funciona tanto en Sanity como en los archivos locales de contenido. El HTML se
escapa antes de convertir los marcadores, así que solo se genera `<strong>` y no
se permite HTML arbitrario. La conversión vive en `src/lib/richText.ts` y se
aplica a descripciones, párrafos, respuestas de FAQ y notas.

Si editas en Sanity, recuerda **publicar** el documento y volver a desplegar
(el contenido se lee en build time).

## Donativos con Stripe

El formulario de `/donar` usa **Stripe Checkout embebido**, así que el donante
elige monto, moneda (USD o MXN) y frecuencia (una vez o mensual) sin salir del
sitio. El pago con tarjeta se completa en la misma página; solo los bancos que
lo requieran abren su ventana de autenticación 3D Secure.

Stripe incluye tarjetas de crédito/débito, Apple Card (como Mastercard), Apple
Pay y Google Pay. PayPal no forma parte de Stripe, por eso se ofrece como método
aparte con un botón alojado (ver más abajo).

### Configurar claves

1. Crea la cuenta en **Stripe Estados Unidos** y quédate en modo de prueba.
2. Copia las claves desde <https://dashboard.stripe.com/test/apikeys>.
3. Crea un archivo `.env` a partir de `.env.example`:

```bash
cp .env.example .env
```

```bash
STRIPE_SECRET_KEY=sk_test_...
PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

En Vercel, agrega las mismas variables en **Project → Settings → Environment
Variables** para Production y Preview. `STRIPE_SECRET_KEY` solo se usa en el
endpoint serverless; `PUBLIC_STRIPE_PUBLISHABLE_KEY` se expone al navegador.
Como la clave publicable se incorpora al HTML estático durante el build, vuelve
a desplegar después de agregarla o cambiarla.

Sin claves configuradas, `/donar` muestra un aviso y mantiene disponibles las
demás formas de donar (PayPal si está configurado, WhyDonate y Zelle). Con
claves de prueba, usa las
[tarjetas de prueba de Stripe](https://docs.stripe.com/testing) (por ejemplo
`4242 4242 4242 4242`, cualquier fecha futura y CVC).

### Cómo funciona

- `src/components/DonationForm.astro` valida el monto y llama a
  `POST /api/create-donation-session`.
- `src/pages/api/create-donation-session.ts` valida monto, moneda, frecuencia e
  idioma con `src/lib/donations.ts`, crea una sesión `embedded_page` y devuelve
  el `client_secret`.
- En modo mensual la sesión es de tipo `subscription` con precio recurrente
  mensual; en una vez, es un pago único. El donante puede cancelar la
  suscripción cuando quiera.
- Los montos, límites y preajustes por moneda se editan en
  `src/lib/donations.ts`.

### Apple Pay y Google Pay

Google Pay funciona automáticamente en navegadores compatibles. Apple Pay
requiere HTTPS y registrar el dominio en **Stripe Dashboard → Settings → Payment
methods → Apple Pay**. Usa `feyvidafundacion.org` en producción y el dominio de
Vista Previa si quieres probarlo ahí; el registro de prueba y el de producción
son independientes.

### Moneda MXN desde una cuenta de EE. UU.

La cuenta puede cobrar en MXN y liquidar en USD, con la conversión y comisiones
de Stripe. Antes de publicar, confirma en el Dashboard que MXN esté habilitado
para tu cuenta y revisa la comisión por conversión. Si prefieres evitar esa
conversión, deja solo USD en `donationCurrencies` (`src/lib/donations.ts`).

## Donativos con PayPal

PayPal se muestra como una tarjeta adicional en **“Otras formas de donar”**. No
reemplaza a Stripe: es una alternativa para quienes prefieren pagar con su saldo
o cuenta PayPal.

1. Crea una cuenta **PayPal Business** para la fundación.
2. En <https://www.paypal.com/donate/buttons>, crea un botón de donación con los
   montos, la moneda y, si quieres, la opción mensual.
3. Copia el `hosted_button_id` y agrégalo a `.env`:

```bash
PUBLIC_PAYPAL_HOSTED_BUTTON_ID_USD=...
PUBLIC_PAYPAL_HOSTED_BUTTON_ID_MXN=...
# o un solo botón, sin distinguir moneda:
PUBLIC_PAYPAL_HOSTED_BUTTON_ID=...
```

Sin estas variables la tarjeta de PayPal no se muestra. Los IDs se incorporan al
HTML durante el build, así que vuelve a desplegar después de cambiarlos. En Vercel
agrégalos en **Project → Settings → Environment Variables**.

Notas:

- PayPal maneja sus propios montos, moneda y recurrencia; no comparte el monto
  elegido en el formulario de Stripe.
- Un botón alojado tiene una sola moneda. Para USD y MXN crea dos botones y usa
  las variables `_USD` y `_MXN`.
- El botón abre PayPal en una ventana emergente (o pestaña nueva si el navegador
  bloquea la ventana). El donante vuelve al sitio al terminar.
- Comisiones de PayPal EE. UU. (consultadas en 2026): 2.89% + $0.49 USD para
  donativos, o 1.99% + $0.49 si PayPal aprueba la tarifa de caridad confirmada
  (requiere ser 501(c)(3) de EE. UU. o equivalente). Donativos internacionales:
  +1.50%. En MXN la comisión fija es de 9.00 MXN.

## Contenido remoto con Sanity (opcional)

El sitio usa contenido local por defecto. Si existen estas variables de entorno,
`getContent(locale)` consulta Sanity en build time y mezcla el resultado con el
contenido local:

```bash
SANITY_PROJECT_ID=...
SANITY_DATASET=production
SANITY_API_VERSION=2025-01-01   # opcional
SANITY_READ_TOKEN=...           # opcional, para datasets privados
```

La consulta espera documentos `_type == "siteContent"` con un campo `locale`.
El merge es profundo: los objetos se combinan y los arrays no vacíos reemplazan
al contenido local. Si Sanity falla o no está configurado, se usa el contenido
local sin romper el build.

El Studio vive en `studio/` y ya incluye los esquemas `siteContent`, `post` y
`project`.
Consulta [`studio/README.md`](studio/README.md) para configurarlo, importar el
contenido local y publicarlo. En Vercel solo se necesitan las variables
`SANITY_*`; el Studio se publica aparte con `npm run studio:deploy`.

### Notas y publicaciones

Cualquier persona con una cuenta de Sanity invitada al proyecto puede publicar
notas sin tocar el código:

1. Entra al Studio y elige **Create new → Nota**.
2. Completa **Título**, **Idioma**, **Slug** (se genera desde el título), **Fecha
   de publicación**, **Resumen**, **Imagen de portada** y **Contenido**.
3. Pulsa **Publish**. El webhook `Vercel deploy` reconstruye el sitio y la nota
   aparece en `/notas` (español) o `/en/notes` (inglés).

El **Contenido** usa Portable Text: permite negritas, cursivas, enlaces,
subtítulos, listas y citas desde botones, sin escribir `**`.

Las notas se leen en build time desde Sanity (`_type == "post"`). La portada se
sirve optimizada desde el CDN de Sanity. Si no hay notas publicadas, el listado
muestra un aviso y no se genera ninguna página de detalle.

### Proyectos y resultados

Los proyectos también se publican desde el Studio:

1. Elige **Create new → Proyecto**.
2. Completa **Título**, **Idioma**, **Fecha de inicio**, **Estado**, **Ubicación**,
   **Descripción** e **Imagen principal**.
3. Opcional: **Fecha de fin**, **Logo o distintivo**, **Galería** y **Necesidades
   del proyecto**.
4. Pulsa **Publish**.

El sitio clasifica cada proyecto automáticamente:

- **Próximo:** su fecha de inicio es futura. El más cercano aparece destacado en
  Inicio como próxima brigada.
- **En curso:** ya empezó y todavía no terminó. Aparece en el listado de
  `/proyectos` y `/en/projects`.
- **Finalizado:** marca **Proyecto finalizado** o pon una **Fecha de fin** ya
  pasada. Deja de contarse como próximo y pasa a **Resultados** cuando publiques
  su texto.

Para publicar los resultados de una brigada:

1. Abre el proyecto y marca **Proyecto finalizado**.
2. Llena **Fecha del informe de resultados**, **Resultados** y, si quieres,
   **Fotos de resultados**.
3. Pulsa **Publish**. El webhook reconstruye Vercel y el resultado aparece en
   Inicio y en `/proyectos#resultados`.

Si no hay próxima brigada, el Inicio muestra el resultado más reciente; si aún no
hay resultados publicados, muestra la campaña activa.

La **primera cifra del hero** se genera automáticamente con la fecha y el título
de ese proyecto destacado (o del resultado publicado). Si no hay proyectos,
muestra `13+ · años sirviendo`. Las demás cifras se editan en Studio →
**Estadísticas**.

- Las imágenes se suben al Studio y se sirven optimizadas desde el CDN de Sanity.
- La descripción y los resultados admiten **negritas** con la sintaxis `**texto**`.

Mientras Sanity no esté configurado, el sitio usa los proyectos locales de
`src/data/content/*.ts` como respaldo.

### Video de fondo del hero

El hero de Inicio puede usar una imagen (predeterminada), un video local o un
video de YouTube. En el Studio abre **Contenido del sitio → Español/English →
Inicio → Hero → Fondo del hero** y elige **Tipo de fondo**:

- **Imagen**: usa `src/assets/images/Hero.jpg`.
- **Video local**: escribe la ruta del archivo en `public/videos`, por ejemplo
  `/videos/hero.mp4`. Consulta `public/videos/LEEME.md` para los formatos
  recomendados.
- **Video de YouTube**: pega el enlace normal, corto, embed o Shorts. El video
  debe ser público o no listado; se reproduce silenciado, en bucle y sin
  controles.

El video local se reproduce con `autoplay`, `muted`, `loop` y `playsinline`, y
usa la imagen del hero como póster mientras carga. Si falta el archivo o el
enlace de YouTube no es válido, el sitio vuelve a mostrar la imagen. En móvil,
los navegadores pueden pausar el video automático para ahorrar datos; el póster
sigue visible.

El video local se sirve desde el propio dominio y suma peso al despliegue. Si
supera ~10 MB, comprímelo o alójalo en un CDN y pega la URL completa en el mismo
campo.

## Despliegue en Vercel

1. Sube el repositorio a GitHub/GitLab.
2. En Vercel, importa el proyecto (framework **Astro** se detecta automáticamente).
3. Build command: `npm run build`. Deja el *Output Directory* vacío: el adaptador
   `@astrojs/vercel` genera `.vercel/output` con las páginas estáticas y la
   función serverless del donativo.
4. Configura las variables de entorno de Stripe y actualiza el dominio y `site`
   en `astro.config.mjs`; `robots.txt` usa
   `https://feyvidafundacion.org/sitemap-index.xml`.

`vercel.json` solo declara el framework y los comandos de build/instalación.
`.nvmrc` fija **Node 22** (Astro 7 requiere Node `>=22.12.0`). Vercel Analytics
está activo mediante `@vercel/analytics`.

Antes de desplegar:

```bash
npm run check   # 0 errores
npm run build   # genera dist/
```

## Próximos pasos sugeridos

- [ ] Completar la checklist de cuentas y vinculaciones (arriba)
- [ ] Formulario de contacto funcional (Formspree, Resend o Vercel Functions)
- [ ] Webhook de Stripe para registrar donativos y enviar recibos
- [x] Sección de publicaciones con Sanity: listado, detalle, idiomas y webhook
- [ ] Aviso de privacidad, términos y política de reembolsos
- [ ] Open Graph por página
- [ ] Detalle individual por proyecto/brigada
