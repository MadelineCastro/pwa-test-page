import {
  defineConfig,
  minimal2023Preset as preset,
} from '@vite-pwa/assets-generator/config'

// genera icono de PWA y otros assets a partir de un logo SVG.
export default defineConfig({
  headLinkOptions: {
    preset: '2023',
  },
  preset: {
    ...preset,
    maskable: {
      ...preset.maskable,
      resizeOptions: { background: '#f97316' },
    },
    apple: {
      ...preset.apple,
      resizeOptions: { background: '#f97316' },
    },
  },
  images: ['public/logo.svg'],
})