# Sanity Studio — Fundación Fe y Vida

Panel para editar el contenido que el sitio lee en build time desde Sanity.

## Requisitos

- Node.js 22 o superior.
- Un proyecto de Sanity y un dataset (`production`).
- El **Project ID** de Sanity.

## Configuración

1. Copia el archivo de variables:

   ```bash
   cp studio/.env.example studio/.env
   ```

2. Completa `studio/.env`:

   ```env
   SANITY_STUDIO_PROJECT_ID=tu_project_id
   SANITY_STUDIO_DATASET=production
   ```

3. Instala las dependencias del Studio (solo la primera vez):

   ```bash
   npm run studio:install
   ```

4. Arranca el Studio en local:

   ```bash
   npm run studio
   ```

   Se abre en <http://localhost:3333>.

## Cargar el contenido actual

El esquema espera **un documento por idioma** (`es`, `en`) con
`_type: "siteContent"` y un campo `locale`.

Puedes crear los documentos a mano desde el Studio o importar el contenido local
como punto de partida:

```bash
npm run sanity:seed
cd studio
npx sanity login
npx sanity dataset import seed/siteContent.ndjson production --replace
```

`--replace` reemplaza los documentos con los mismos `_id` (`siteContent-es`,
`siteContent-en`, etc.). Úsalo con cuidado si ya editaste contenido en Sanity.

## Publicar el Studio

```bash
npm run studio:deploy
```

El host está configurado en `sanity.cli.ts` (`studioHost: 'feyvida'`), así que
el Studio queda en `https://feyvida.sanity.studio`.

Después agrega ese dominio y `http://localhost:3333` en
**Sanity → API → CORS origins**.

## Conectar el sitio

En el `.env` de la raíz (y en Vercel → Environment Variables):

```env
SANITY_PROJECT_ID=tu_project_id
SANITY_DATASET=production
SANITY_API_VERSION=2025-01-01
```

No necesitas `SANITY_READ_TOKEN` si el dataset es público.

El sitio consulta Sanity **solo durante el build**. Después de publicar cambios
hay que volver a desplegar; el webhook de Sanity → Vercel lo hace automáticamente.

## Webhook Sanity → Vercel

El objetivo es que cada publicación en Sanity reconstruya el sitio
automáticamente.

### 1. Crear el Deploy Hook en Vercel

En Vercel, abre el proyecto y ve a **Settings → Git → Deploy Hooks**:

- Nombre: `sanity-content`
- Rama: `main` (o la rama de producción)
- Copia la URL generada. Es un secreto; no la subas al repositorio.

### 2. Crear un token con permiso de webhooks

El token de contenido con rol **Editor** no puede administrar webhooks. Necesitas
uno con rol **Developer** o **Administrator**, o iniciar sesión con:

```bash
cd studio
npx sanity login
```

### 3. Crear el webhook

Con la URL de Vercel y el token de administración:

```bash
VERCEL_DEPLOY_HOOK_URL='https://api.vercel.com/v1/integrations/deploy/...' \
SANITY_MANAGEMENT_TOKEN='...' \
npm run sanity:webhook
```

El script:

- Lista los webhooks existentes.
- Crea o actualiza el webhook llamado `Vercel deploy`.
- Escucha `create`, `update` y `delete` de documentos `siteContent`, `post` y
  `project`.
- No imprime el token ni la URL de Vercel.

Puedes revisar el payload sin crear nada:

```bash
DRY_RUN=1 VERCEL_DEPLOY_HOOK_URL='https://...' SANITY_MANAGEMENT_TOKEN='...' npm run sanity:webhook
```

### 4. Probar

1. Publica un cambio en el Studio.
2. En Sanity → API → Webhooks → `Vercel deploy` → intentos, revisa que la
   entrega haya sido exitosa.
3. En Vercel → Deployments, confirma que se creó un despliegue nuevo.


## Notas

- **Nota** crea publicaciones bilingües: título, slug, fecha, resumen, portada y
  cuerpo con Portable Text (negritas, listas, enlaces, citas). Al publicar, el
  webhook reconstruye el sitio y aparece en `/notas` o `/en/notes`.
- **Proyecto** crea las brigadas y campañas. El proyecto con **fecha de inicio**
  futura más cercana se destaca en Inicio; los próximos y los que están en curso
  aparecen en `/proyectos` o `/en/projects`.
- Para pasar un proyecto a **Resultados**, marca **Proyecto finalizado** o pon una
  **Fecha de fin** pasada, y llena **Resultados** (con **Fecha del informe** y
  **Fotos de resultados** opcionales). Aparece en Inicio y en la sección
  `Resultados` de `/proyectos#resultados`. Si no hay próxima brigada, Inicio
  prefiere el resultado más reciente; si no hay resultados, muestra la campaña
  activa.
- La primera cifra del hero se calcula sola a partir de ese proyecto (fecha y
  título, o fecha y etiqueta `Resultados`). Si no hay proyectos, usa el primer
  hito de **Historia → Hitos**. Las otras cifras se editan en **Estadísticas**.
- Los proyectos usan imágenes subidas al Studio (principal, logo, galería y fotos
  de resultados) y se sirven desde el CDN de Sanity. La descripción y los
  resultados admiten `**negritas**`.
- En **Inicio → Hero → Fondo del hero** puedes cambiar la imagen por un video
  local (`/videos/archivo.mp4` dentro de `public/videos`) o por un enlace de
  YouTube. Deja el tipo en **Imagen** para usar la portada de siempre.
- Para poner palabras en negrita dentro de un párrafo, escribe `**texto**` en el
  campo correspondiente. El sitio lo convierte en `<strong>texto</strong>` al
  compilar. No se admite HTML arbitrario.
- Los campos de imagen (`team[].image`, `upcomingProjects[].image`, etc.) son
  rutas de texto, no archivos subidos. Para usar el Asset Pipeline de Sanity hay
  que adaptar los componentes del sitio.
- El merge es profundo: puedes guardar solo una parte de los campos y el resto
  se toma del contenido local.
- Los arrays no vacíos reemplazan al contenido local.
