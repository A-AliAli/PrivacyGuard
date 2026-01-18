import { useState } from 'react'
import { BrowserBar } from './components/BrowserBar'
import { GoogleHomepage } from './components/GoogleHomepage'
import { ZoomHomepage } from './components/ZoomHomepage'
import { PermissionsPanel } from './components/PermissionsPanel'

function App() {
  const [page, setPage] = useState<'google' | 'zoom'>('google')
  const [showPermissions, setShowPermissions] = useState(false)

  const [zoomPermissions, setZoomPermissions] = useState({
    camera: true,
    microphone: true,
    screenSharing: true,
    notifications: true,
    storage: true,
  })

  

  const isZoomEnabled = Object.values(zoomPermissions).some(
    (value) => value === true
  )

  const onZoomPermissionChange = (key: string, value: boolean) => {
    setZoomPermissions((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  const disableAllZoomPermissions = () => {
    setZoomPermissions({
      camera: false,
      microphone: false,
      screenSharing: false,
      notifications: false,
      storage: false,
    })
  }

  const currentUrl =
    page === 'google'
      ? 'https://www.google.com'
      : 'https://zoom.us'

  return (
    <div className="min-h-screen bg-gray-50">
      <BrowserBar
        currentUrl={currentUrl}
        onBack={() => setPage('google')}
      />

      {showPermissions && (
        <PermissionsPanel
          onClose={() => setShowPermissions(false)}
          zoomPermissions={zoomPermissions}
          onZoomPermissionChange={onZoomPermissionChange}
          isZoomEnabled={isZoomEnabled}
          onDisableZoom={disableAllZoomPermissions}
        />
      )}

      {page === 'google' && (
        <GoogleHomepage
          onSearch={(text) => {
            if (text.toLowerCase() === 'zoom') {
              setPage('zoom')
            }
          }}
          onOpenPermissions={() => setShowPermissions(true)}
        />
      )}

      {page === 'zoom' && (
        <ZoomHomepage
          zoomPermissions={zoomPermissions}
          onZoomPermissionChange={onZoomPermissionChange}
        />
      )}
    </div>
  )
}

export default App
