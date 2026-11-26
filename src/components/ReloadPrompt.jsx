import { useRegisterSW } from 'virtual:pwa-register/react'

const UPDATE_INTERVAL = 60 * 60 * 1000

function ReloadPrompt() {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(swUrl, registration) {
      if (!registration) return
      setInterval(() => {
        registration.update()
      }, UPDATE_INTERVAL)
    },
    onRegisterError(error) {
      console.error('Error al registrar el service worker:', error)
    },
  })

  const close = () => {
    setOfflineReady(false)
    setNeedRefresh(false)
  }

  if (!offlineReady && !needRefresh) return null

  return (
    <div className="toast" role="alert">
      <p>
        {needRefresh
          ? 'Hay una nueva versión disponible.'
          : 'La app está lista para usarse sin conexión.'}
      </p>
      <div className="toast-actions">
        {needRefresh && (
          <button className="btn btn-primary" onClick={() => updateServiceWorker(true)}>
            Actualizar
          </button>
        )}
        <button className="btn btn-ghost" onClick={close}>
          Cerrar
        </button>
      </div>
    </div>
  )
}

export default ReloadPrompt