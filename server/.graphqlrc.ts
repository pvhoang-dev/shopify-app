import { ApiType, preset, pluckConfig } from '@shopify/api-codegen-preset'
import { ApiVersion } from '@shopify/shopify-api'
export default {
  // For syntax highlighting / auto-complete when writing operations
  projects: {
    default: {
      // For type extraction
      schema: 'https://shopify.dev/admin-graphql-direct-proxy/2025-01',
      documents: ['./src'],
      extensions: {
        codegen: {
          // Enables support for `#graphql` tags, as well as `/* GraphQL */`
          pluckConfig,
          generates: {
            './src/types/graphql/admin.schema.json': {
              plugins: ['introspection'],
            },
            './src/types/graphql/admin.types.ts': {
              plugins: ['typescript'],
            },
            './src/types/graphql/admin.generated.ts': {
              preset,
              presetConfig: {
                apiType: ApiType.Admin,
                apiVersion: ApiVersion.January25,
              },
            },
          },
        },
      },
    },
  },
}
