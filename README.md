# Mascotas de la Empresa

PWA de prueba hecha con **React + Vite** para registrar las mascotas de las personas de la empresa (nombre, edad y dueño).

**Demo:** https://pwa-test-page.vercel.app/

## Características

- Instalable en computadora, Android e iPhone
- Funciona sin conexión (service worker con Workbox)
- Avisa cuando hay una versión nueva
- Datos guardados en `localStorage` (en cada dispositivo)
- Modo oscuro automático

## Tecnologías

- [React](https://react.dev) + [Vite](https://vite.dev)
- [vite-plugin-pwa](https://vite-pwa-org.netlify.app) (manifest + service worker)
- [@vite-pwa/assets-generator](https://vite-pwa-org.netlify.app/assets-generator/) (íconos)

## Cómo correrlo

```bash
npm install
npm run dev          # desarrollo
npm run build        # build de producción
npm run preview      # probar el build (aquí se prueba la PWA)
```

Para regenerar los íconos después de cambiar `public/logo.svg`:

```bash
npm run generate-pwa-assets
```

## Estructura

```
src/
├── components/
│   ├── OfflineBanner.jsx   # barra de "Sin conexión"
│   ├── PetForm.jsx         # formulario para agregar
│   ├── PetList.jsx         # lista de mascotas
│   └── ReloadPrompt.jsx    # aviso de nueva versión / listo offline
├── hooks/
│   ├── useOnlineStatus.js  # detecta si hay internet
│   └── usePets.js          # lógica + localStorage
├── App.jsx
└── index.css
```
