import {
  X,
  Camera,
  Mic,
  Monitor,
  Bell,
  MapPin,
  HardDrive,
  Trash2,
} from 'lucide-react'
import { PermissionCard } from './PermissionCard'
import { useState } from 'react'

interface PermissionsPanelProps {
  onClose: () => void
  zoomPermissions: {
    camera: boolean
    microphone: boolean
    screenSharing: boolean
    notifications: boolean
    storage: boolean
  }
  onZoomPermissionChange: (key: string, value: boolean) => void
  isZoomEnabled: boolean
  onDisableZoom: () => void
}

interface Permission {
  icon: React.ReactNode
  title: string
  description: string
  defaultEnabled: boolean
  iconColor: string
}

interface AppPermission {
  name: string
  url: string
  icon: string
  permissions: Permission[]
}

const APPS: AppPermission[] = [
  {
    name: 'Discord',
    url: 'discord.com',
    icon: '💬',
    permissions: [
      {
        icon: <Camera className="w-8 h-8" />,
        title: 'Camera',
        description: 'Access camera for video calls',
        defaultEnabled: true,
        iconColor: 'bg-blue-100 text-blue-600',
      },
      {
        icon: <Mic className="w-8 h-8" />,
        title: 'Microphone',
        description: 'Access microphone for voice chat',
        defaultEnabled: true,
        iconColor: 'bg-purple-100 text-purple-600',
      },
      {
        icon: <Bell className="w-8 h-8" />,
        title: 'Notifications',
        description: 'Send notifications for messages',
        defaultEnabled: true,
        iconColor: 'bg-amber-100 text-amber-600',
      },
    ],
  },
  {
    name: 'Google Meet',
    url: 'meet.google.com',
    icon: '📹',
    permissions: [
      {
        icon: <Camera className="w-8 h-8" />,
        title: 'Camera',
        description: 'Access camera for video meetings',
        defaultEnabled: true,
        iconColor: 'bg-blue-100 text-blue-600',
      },
      {
        icon: <Mic className="w-8 h-8" />,
        title: 'Microphone',
        description: 'Access microphone for audio',
        defaultEnabled: true,
        iconColor: 'bg-purple-100 text-purple-600',
      },
      {
        icon: <Monitor className="w-8 h-8" />,
        title: 'Screen Sharing',
        description: 'Share your screen with participants',
        defaultEnabled: true,
        iconColor: 'bg-green-100 text-green-600',
      },
      {
        icon: <Bell className="w-8 h-8" />,
        title: 'Notifications',
        description: 'Meeting reminders and notifications',
        defaultEnabled: true,
        iconColor: 'bg-amber-100 text-amber-600',
      },
    ],
  },
  {
    name: 'Spotify',
    url: 'spotify.com',
    icon: '🎵',
    permissions: [
      {
        icon: <Bell className="w-8 h-8" />,
        title: 'Notifications',
        description: 'New releases and playlist updates',
        defaultEnabled: false,
        iconColor: 'bg-amber-100 text-amber-600',
      },
      {
        icon: <HardDrive className="w-8 h-8" />,
        title: 'Storage',
        description: 'Save music for offline listening',
        defaultEnabled: true,
        iconColor: 'bg-rose-100 text-rose-600',
      },
    ],
  },
  {
    name: 'Twitter',
    url: 'twitter.com',
    icon: '🐦',
    permissions: [
      {
        icon: <Bell className="w-8 h-8" />,
        title: 'Notifications',
        description: 'Tweets, mentions, and messages',
        defaultEnabled: true,
        iconColor: 'bg-amber-100 text-amber-600',
      },
      {
        icon: <MapPin className="w-8 h-8" />,
        title: 'Location',
        description: 'Add location to your tweets',
        defaultEnabled: false,
        iconColor: 'bg-cyan-100 text-cyan-600',
      },
      {
        icon: <Camera className="w-8 h-8" />,
        title: 'Camera',
        description: 'Take photos for tweets',
        defaultEnabled: false,
        iconColor: 'bg-blue-100 text-blue-600',
      },
    ],
  },
]

export function PermissionsPanel({
  onClose,
  zoomPermissions,
  onZoomPermissionChange,
  isZoomEnabled,
  onDisableZoom,
}: PermissionsPanelProps) {
  const [confirmApp, setConfirmApp] = useState<{
    name: string
    onConfirm: () => void
  } | null>(null)

  const [toast, setToast] = useState<{
    message: string
    type: 'success' | 'error'
  } | null>(null)

  const showToast = (
    message: string,
    type: 'success' | 'error'
  ) => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 2000)
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-6xl max-h-[90vh] shadow-2xl flex flex-col relative">
        
        {toast && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50">
            <div
              className={`px-6 py-3 rounded-xl shadow-lg text-white text-sm font-medium
                ${
                  toast.type === 'success'
                    ? 'bg-green-500'
                    : 'bg-red-500'
                }`}
            >
              {toast.message}
            </div>
          </div>
        )}

        <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-1">
              App Permissions
            </h2>
            <p className="text-blue-100 text-lg">
              Manage permissions for your applications
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-3 hover:bg-white/20 rounded-xl transition-colors"
          >
            <X className="w-7 h-7" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {isZoomEnabled && (
            <div className="mb-10">
              <div className="flex items-center justify-between mb-6 pb-4 border-b-2 border-gray-200">
                <div className="flex items-center gap-4">
                  <div className="text-5xl">📹</div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      Zoom
                    </h3>
                    <p className="text-gray-500 text-lg">
                      zoom.us
                    </p>
                  </div>
                </div>

                <button
                  onClick={() =>
                    setConfirmApp({
                      name: 'Zoom',
                      onConfirm: onDisableZoom,
                    })
                  }
                  className="flex items-center gap-3 px-6 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition"
                >
                  <Trash2 className="w-5 h-5" />
                  disable All Permissions
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {(Object.keys(
                  zoomPermissions
                ) as Array<keyof typeof zoomPermissions>).map(
                  (key) => (
                    <PermissionCard
                      key={key}
                      icon={
                        key === 'camera' ? (
                          <Camera className="w-8 h-8" />
                        ) : key === 'microphone' ? (
                          <Mic className="w-8 h-8" />
                        ) : key === 'screenSharing' ? (
                          <Monitor className="w-8 h-8" />
                        ) : key === 'notifications' ? (
                          <Bell className="w-8 h-8" />
                        ) : (
                          <HardDrive className="w-8 h-8" />
                        )
                      }
                      title={key}
                      description=""
                      defaultEnabled={zoomPermissions[key]}
                      isEnabled={zoomPermissions[key]}
                      onToggle={(v) => {
                        onZoomPermissionChange(key, v)
                        showToast(
                          v
                            ? `تم تفعيل صلاحية ${key}`
                            : `تم إلغاء صلاحية ${key}`,
                          v ? 'success' : 'error'
                        )
                      }}
                      iconColor="bg-blue-100 text-blue-600"
                    />
                  )
                )}
              </div>
            </div>
          )}

          {APPS.map((app) => (
            <div key={app.name} className="mb-10 last:mb-0">
              <div className="flex items-center justify-between mb-6 pb-4 border-b-2 border-gray-200">
                <div className="flex items-center gap-4">
                  <div className="text-5xl">{app.icon}</div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {app.name}
                    </h3>
                    <p className="text-gray-500 text-lg">
                      {app.url}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() =>
                    setConfirmApp({
                      name: app.name,
                      onConfirm: () =>
                        alert(
                          `تم إلغاء جميع الأذونات لتطبيق ${app.name}`
                        ),
                    })
                  }
                  className="flex items-center gap-3 px-6 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition"
                >
                  <Trash2 className="w-5 h-5" />
                  disable All Permissions
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {app.permissions.map((permission, idx) => (
                  <PermissionCard
                    key={idx}
                    icon={permission.icon}
                    title={permission.title}
                    description={permission.description}
                    defaultEnabled={permission.defaultEnabled}
                    iconColor={permission.iconColor}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {confirmApp && (
        <div className="fixed inset-0 z-[60] bg-black/40 flex items-center justify-center">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
            <h3 className="text-xl font-bold mb-3">
              تأكيد الإجراء
            </h3>
            <p className="text-gray-600 mb-6">
              هل أنت متأكد من إلغاء جميع الصلاحيات لتطبيق
              <strong> {confirmApp.name}</strong>؟
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setConfirmApp(null)}
                className="px-5 py-2 bg-gray-100 rounded-lg"
              >
                تراجع
              </button>
              <button
                onClick={() => {
                  confirmApp.onConfirm()
                  setConfirmApp(null)
                }}
                className="px-5 py-2 bg-red-600 text-white rounded-lg"
              >
                نعم، إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
