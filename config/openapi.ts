import { serializer } from '#providers/api_provider'
import { defineConfig } from '@foadonis/openapi'
import { TransformerTypeLoader } from '@foadonis/openapi/transformers'

export default defineConfig({
  ui: 'scalar',
  document: {
    info: {
      title: 'My API',
      version: '1.0.0',
    },
  },
  loaders: [TransformerTypeLoader({ serializer })],
})
