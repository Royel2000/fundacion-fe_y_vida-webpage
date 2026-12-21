import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const WEBHOOK_NAME = 'Vercel deploy'

function parseEnv(contents) {
  const values = {}

  for (const line of contents.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue

    const separator = trimmed.indexOf('=')
    if (separator === -1) continue

    const key = trimmed.slice(0, separator).trim()
    let value = trimmed.slice(separator + 1).trim()

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }

    values[key] = value
  }

  return values
}

async function readEnvFile(path) {
  if (!existsSync(path)) return {}
  return parseEnv(await readFile(path, 'utf8'))
}

function fail(message) {
  console.error(`\n${message}\n`)
  process.exit(1)
}

const root = process.cwd()
const rootEnv = await readEnvFile(resolve(root, '.env'))

const projectId = process.env.SANITY_PROJECT_ID || rootEnv.SANITY_PROJECT_ID
const dataset = process.env.SANITY_DATASET || rootEnv.SANITY_DATASET || 'production'
const token = process.env.SANITY_MANAGEMENT_TOKEN || process.env.SANITY_AUTH_TOKEN
const deployHookUrl = process.env.VERCEL_DEPLOY_HOOK_URL

const missing = []

if (!projectId) missing.push('SANITY_PROJECT_ID')
if (!token) missing.push('SANITY_MANAGEMENT_TOKEN')
if (!deployHookUrl) missing.push('VERCEL_DEPLOY_HOOK_URL')

if (missing.length) {
  fail(
    [
      'Faltan variables para configurar el webhook:',
      ...missing.map((name) => `  - ${name}`),
      '',
      'El token debe tener permiso para administrar webhooks (rol Developer o Administrator).',
      'El token Editor de contenido no sirve para este paso.',
    ].join('\n'),
  )
}

const apiVersion = 'v2025-02-19'
const endpoint = `https://${projectId}.api.sanity.io/${apiVersion}/hooks/projects/${projectId}`

const webhook = {
  type: 'document',
  name: WEBHOOK_NAME,
  description: 'Reconstruye el sitio en Vercel cuando cambia el contenido o se publica una nota o proyecto.',
  url: deployHookUrl,
  dataset,
  rule: {
    on: ['create', 'update', 'delete'],
    filter: '_type in ["siteContent", "post", "project"]',
    projection: '{_id, _type, locale}',
  },
  apiVersion,
  httpMethod: 'POST',
  includeDrafts: false,
  isDisabledByUser: false,
}

if (process.env.DRY_RUN === '1') {
  console.log(
    JSON.stringify(
      {
        ...webhook,
        url: 'https://api.vercel.com/v1/integrations/deploy/<oculto>',
      },
      null,
      2,
    ),
  )
  process.exit(0)
}

const headers = {
  Authorization: `Bearer ${token}`,
  'Content-Type': 'application/json',
}

async function readJson(response) {
  const text = await response.text()
  try {
    return JSON.parse(text)
  } catch {
    return { raw: text }
  }
}

const listResponse = await fetch(endpoint, { headers })
const listPayload = await readJson(listResponse)

if (!listResponse.ok) {
  if ([401, 403].includes(listResponse.status)) {
    fail(
      [
        `Sanity rechazó el token (${listResponse.status}).`,
        'El token necesita el permiso sanity.project.webhooks/read y /create.',
        'Crea un token con rol Developer o Administrator, o usa `npx sanity login`.',
      ].join('\n'),
    )
  }

  fail(`No se pudieron listar los webhooks (${listResponse.status}): ${JSON.stringify(listPayload)}`)
}

const hooks = Array.isArray(listPayload) ? listPayload : (listPayload.result ?? [])
const existing = hooks.find((hook) => hook.name === WEBHOOK_NAME)

const isUpdate = Boolean(existing)
const url = isUpdate ? `${endpoint}/${existing.id}` : endpoint
const method = isUpdate ? 'PATCH' : 'POST'

// La API de Sanity no acepta el campo "type" al actualizar un webhook existente.
const payloadBody = isUpdate ? { ...webhook } : webhook
if (isUpdate) delete payloadBody.type

const response = await fetch(url, {
  method,
  headers,
  body: JSON.stringify(payloadBody),
})
const payload = await readJson(response)

if (!response.ok) {
  fail(`No se pudo ${isUpdate ? 'actualizar' : 'crear'} el webhook (${response.status}): ${JSON.stringify(payload)}`)
}

console.log(
  `${isUpdate ? 'Actualizado' : 'Creado'} el webhook "${WEBHOOK_NAME}" (${payload.id ?? existing?.id ?? 'sin id'}).`,
)
console.log(`Dataset: ${dataset}`)
console.log(`Filtro: _type in ["siteContent", "post", "project"]`)
console.log('Eventos: create, update, delete')
console.log('URL de Vercel: oculta')
