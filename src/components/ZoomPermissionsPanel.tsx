import { X, Camera, Mic, Monitor, Bell, HardDrive, Trash2 } from 'lucide-react'
import { PermissionCard } from './PermissionCard'

interface ZoomPermissionsPanelProps {
  onClose: () => void
  zoomPermissions: {
    camera: boolean
    microphone: boolean
    screenSharing: boolean
    notifications: boolean
    storage: boolean
  }
  onZoomPermissionChange: (key: string, value: boolean) => void
  language: 'en' | 'ar'
}

const TEXT = {
  en: {
    title: 'Zoom Permissions',
    subtitle: 'Manage permissions for Zoom',
    disableAll: 'Disable all permissions',
    camera: 'Camera',
    microphone: 'Microphone',
    screen: 'Screen Sharing',
    notifications: 'Notifications',
    storage: 'Storage',
    info: 'You can disable all permissions at once.',
  },
  ar: {
    title: 'صلاحيات زوم',
    subtitle: 'إدارة صلاحيات تطبيق زوم',
    disableAll: 'إلغاء جميع الصلاحيات',
    camera: 'الكاميرا',
    microphone: 'الميكروفون',
    screen: 'مشاركة الشاشة',
    notifications: 'الإشعارات',
    storage: 'التخزين',
    info: 'يمكنك إلغاء جميع الصلاحيات دفعة واحدة.',
  },
}

export function ZoomPermissionsPanel({
  onClose,
  zoomPermissions,
  onZoomPermissionChange,
  language,
}: ZoomPermissionsPanelProps) {
  const t = TEXT[language]

  const disableAllPermissions = () => {
    onZoomPermissionChange('camera', false)
    onZoomPermissionChange('microphone', false)
    onZoomPermissionChange('screenSharing', false)
    onZoomPermissionChange('notifications', false)
    onZoomPermissionChange('storage', false)
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-5xl max-h-[90vh] shadow-2xl flex flex-col">

        <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-1">{t.title}</h2>
            <p className="text-blue-100 text-lg">{t.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="p-3 hover:bg-white/20 rounded-xl transition-colors"
          >
            <X className="w-7 h-7" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8">

          <div className="flex items-center justify-between gap-4 mb-8 pb-6 border-b-2 border-gray-200">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-4xl font-bold shadow-lg">
                Z
              </div>
              <div>
                <h3 className="text-3xl font-bold text-gray-900">Zoom</h3>
                <p className="text-gray-500 text-xl">zoom.us</p>
                <p className="text-gray-600 mt-1">
                  Video conferencing platform
                </p>
              </div>
            </div>

            <button
              onClick={disableAllPermissions}
              className="flex items-center gap-3 px-6 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition"
            >
              <Trash2 className="w-5 h-5" />
              {t.disableAll}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <PermissionCard
              icon={<Camera className="w-8 h-8" />}
              title={t.camera}
              description=""
              defaultEnabled={zoomPermissions.camera}
              isEnabled={zoomPermissions.camera}
              onToggle={(v) => onZoomPermissionChange('camera', v)}
              iconColor="bg-blue-100 text-blue-600"
            />

            <PermissionCard
              icon={<Mic className="w-8 h-8" />}
              title={t.microphone}
              description=""
              defaultEnabled={zoomPermissions.microphone}
              isEnabled={zoomPermissions.microphone}
              onToggle={(v) => onZoomPermissionChange('microphone', v)}
              iconColor="bg-purple-100 text-purple-600"
            />

            <PermissionCard
              icon={<Monitor className="w-8 h-8" />}
              title={t.screen}
              description=""
              defaultEnabled={zoomPermissions.screenSharing}
              isEnabled={zoomPermissions.screenSharing}
              onToggle={(v) =>
                onZoomPermissionChange('screenSharing', v)
              }
              iconColor="bg-green-100 text-green-600"
            />

            <PermissionCard
              icon={<Bell className="w-8 h-8" />}
              title={t.notifications}
              description=""
              defaultEnabled={zoomPermissions.notifications}
              isEnabled={zoomPermissions.notifications}
              onToggle={(v) =>
                onZoomPermissionChange('notifications', v)
              }
              iconColor="bg-amber-100 text-amber-600"
            />

            <PermissionCard
              icon={<HardDrive className="w-8 h-8" />}
              title={t.storage}
              description=""
              defaultEnabled={zoomPermissions.storage}
              isEnabled={zoomPermissions.storage}
              onToggle={(v) => onZoomPermissionChange('storage', v)}
              iconColor="bg-rose-100 text-rose-600"
            />
          </div>

          <div className="mt-8 p-6 bg-blue-50 rounded-2xl border border-blue-200">
            <p className="text-blue-900 text-center text-lg">
              💡 {t.info}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
