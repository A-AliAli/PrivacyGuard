import { useState, useEffect } from 'react'
import { Check, X } from 'lucide-react'

interface PermissionCardProps {
  icon: React.ReactNode
  title: string
  description: string
  defaultEnabled: boolean
  iconColor: string
  isEnabled?: boolean
  onToggle?: (enabled: boolean) => void

  labels?: {
    status?: string
    enabled?: string
    disabled?: string
  }
}

export function PermissionCard({
  icon,
  title,
  description,
  defaultEnabled,
  iconColor,
  isEnabled: controlledIsEnabled,
  onToggle,
  labels,
}: PermissionCardProps) {
  const [internalIsEnabled, setInternalIsEnabled] =
    useState(defaultEnabled)

  const isEnabled =
    controlledIsEnabled !== undefined
      ? controlledIsEnabled
      : internalIsEnabled

  useEffect(() => {
    if (controlledIsEnabled === undefined) {
      setInternalIsEnabled(defaultEnabled)
    }
  }, [defaultEnabled, controlledIsEnabled])

  const handleToggle = () => {
    const newValue = !isEnabled
    if (onToggle) {
      onToggle(newValue)
    } else {
      setInternalIsEnabled(newValue)
    }
  }

  return (
    <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
      <div className="flex items-start justify-between mb-6">
        <div className={`p-4 rounded-2xl ${iconColor}`}>
          {icon}
        </div>

        <button
          onClick={handleToggle}
          className={`relative w-20 h-10 rounded-full transition-all duration-300 ${
            isEnabled ? 'bg-blue-500' : 'bg-gray-300'
          }`}
          aria-label={`Toggle ${title}`}
        >
          <div
            className={`absolute top-1 w-8 h-8 bg-white rounded-full shadow-md transition-transform duration-300 flex items-center justify-center ${
              isEnabled ? 'translate-x-11' : 'translate-x-1'
            }`}
          >
            {isEnabled ? (
              <Check className="w-4 h-4 text-blue-500" />
            ) : (
              <X className="w-4 h-4 text-gray-400" />
            )}
          </div>
        </button>
      </div>

      <div className="mb-4">
        <h3 className="text-gray-900 mb-2 font-semibold">
          {title}
        </h3>
        <p className="text-gray-600 leading-relaxed">
          {description}
        </p>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <span className="text-sm text-gray-500">
          {labels?.status ?? 'Status'}
        </span>

        <span
          className={`px-4 py-2 rounded-full text-sm font-medium ${
            isEnabled
              ? 'bg-green-100 text-green-700'
              : 'bg-gray-100 text-gray-600'
          }`}
        >
          {isEnabled
            ? labels?.enabled ?? 'Enabled'
            : labels?.disabled ?? 'Disabled'}
        </span>
      </div>
    </div>
  )
}
