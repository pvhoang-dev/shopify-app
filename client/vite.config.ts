import { defineConfig } from 'vite'
import { dirname, resolve, join } from 'path'
import { fileURLToPath } from 'url'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'
import { optimizeLodashImports } from '@optimize-lodash/rollup-plugin'
import { createHtmlPlugin } from 'vite-plugin-html'

const proxyOptions = {
  target: `http://127.0.0.1:${process.env.BACKEND_PORT}`,
  changeOrigin: false,
  secure: true,
  ws: false,
}

const host = new URL(process.env.APP_URL || 'http://localhost').hostname

let hmrConfig
if (host === 'localhost') {
  hmrConfig = {
    protocol: 'ws',
    host: 'localhost',
    port: 64999,
    clientPort: 64999,
  }
} else {
  hmrConfig = {
    protocol: 'wss',
    host: host,
    port: parseInt(process.env.FRONTEND_PORT as string) || 4000,
    clientPort: 443,
  }
}

export default defineConfig({
  root: join(dirname(fileURLToPath(import.meta.url)), 'src'),
  build: {
    outDir: '../dist',
  },
  define: {
    // Make SHOPIFY_API_KEY available as VITE_SHOPIFY_API_KEY
    'import.meta.env.VITE_SHOPIFY_API_KEY': JSON.stringify(process.env.SHOPIFY_API_KEY),
  },
  plugins: [
    react(),
    optimizeLodashImports({ useLodashEs: true }),
    visualizer({
      emitFile: true,
      filename: 'stats.html',
    }),
    createHtmlPlugin({
        inject: {
          data: {
            VITE_SHOPIFY_API_KEY: process.env.SHOPIFY_API_KEY,
          },
        },
      }),
  ],
  resolve: {
    preserveSymlinks: true,
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
  server: {
    host: '0.0.0.0', // Listen on all interfaces to fix IPv4/IPv6 binding issues
    port: parseInt(process.env.FRONTEND_PORT as string) || 4000,
    hmr: hmrConfig,
    proxy: {
      '^/(\\?.*)?$': proxyOptions,
      '^/api(/|(\\?.*)?$)': proxyOptions,
      '^/tools(/|(\\?.*)?$)': proxyOptions,
    },
  },
})
