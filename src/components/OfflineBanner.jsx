import { useOnlineStatus } from '../hooks/useOnlineStatus'

function OfflineBanner() {
  const isOnline = useOnlineStatus()

  if (isOnline) return null

  return (
    <div className="offline-banner" role="status">
      Sin conexión :c ¡Pero puedes seguir usando la app! Los cambios se guardan en este dispositivo.
    </div>
  )
}

export default OfflineBanner