import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemaTypes'
import { structure } from './structure'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID

if (!projectId) {
  console.warn(
    '[studio] Falta SANITY_STUDIO_PROJECT_ID. Copia studio/.env.example a studio/.env y completa el ID del proyecto.',
  )
}

export default defineConfig({
  name: 'fe-y-vida',
  title: 'Fundación Fe y Vida',
  projectId: projectId ?? '',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [structureTool({ structure }), visionTool()],
  schema: {
    types: schemaTypes,
  },
})
