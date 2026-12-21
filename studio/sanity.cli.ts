import { defineCliConfig } from 'sanity/cli'

export default defineCliConfig({
  studioHost: 'feyvida',
  deployment: {
    appId: 'gj1nuf3v3et31khngokb6bzo',
  },
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
})
