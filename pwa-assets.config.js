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
      resizeOptions: { background: '#7c3aed' },
    },
    apple: {
      ...preset.apple,
      resizeOptions: { background: '#7c3aed' },
    },
  },
  images: ['public/logo.svg'],
})