import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite-pwa-org.netlify.app/guide/
export default defineConfig({
  preview: {
    allowedHosts: ['.trycloudflare.com'],
  },
  plugins: [
    react(),
    VitePWA({
      // cuando hay versión nueva, el navegador muestra un prompt para que el usuario decida si actualizar o no.
      registerType: 'prompt',

      includeAssets: ['favicon.ico', 'logo.svg', 'apple-touch-icon-180x180.png'],

      // manifest de PWA
      manifest: {
        name: 'Mascotas de la Empresa de Canella',
        short_name: 'Mascotas Canella', // nombre que aparece en el icono del celular
        description: 'Registro de las mascotas de las personas de la empresa.',
        lang: 'es',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        theme_color: '#7c3aed',
        background_color: '#fafafa',
        icons: [
          { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          {
            src: 'maskable-icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },

      // configuración del service worker (Workbox).
      workbox: {
        // guarda todo el build en caché para que la app funcione offline.
        globPatterns: ['**/*.{js,css,html,svg,png,ico}'],
        // borra las cachés de versiones anteriores.
        cleanupOutdatedCaches: true,
      },

      devOptions: {
        enabled: true, // para probar sin tener que levantar otra cosa
      },
    }),
  ],
})