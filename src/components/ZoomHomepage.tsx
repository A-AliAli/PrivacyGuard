import {
  Video,
  Users,
  Calendar,
  MessageSquare,
  Download,
  Phone,
  Monitor,
  Shield,
} from 'lucide-react'
import { useState } from 'react'
import { ZoomPermissionsPanel } from './ZoomPermissionsPanel'

interface ZoomHomepageProps {
  zoomPermissions: {
    camera: boolean
    microphone: boolean
    screenSharing: boolean
    notifications: boolean
    storage: boolean
  }
  onZoomPermissionChange: (key: string, value: boolean) => void
}

const TEXT = {
  en: {
    permissions: 'Permissions',
    title: 'Zoom',
    subtitle1: 'One platform to connect',
    subtitle2: 'Video meetings, team chat, and collaboration',
    newMeeting: 'New Meeting',
    join: 'Join',
    schedule: 'Schedule',
    shareScreen: 'Share Screen',
    why: 'Why Zoom?',
    feature1Title: 'HD Video & Audio',
    feature1Text: 'Crystal clear meetings',
    feature2Title: 'Team Chat',
    feature2Text: 'Channels and direct messages',
    feature3Title: 'Phone System',
    feature3Text: 'Calls from anywhere',
    ctaTitle: 'Ready to get started?',
    signUp: 'Sign Up Free',
    download: 'Download App',
  },
  ar: {
    permissions: 'الصلاحيات',
    title: 'زوم',
    subtitle1: 'منصة واحدة للتواصل',
    subtitle2: 'اجتماعات فيديو، محادثات، وتعاون',
    newMeeting: 'اجتماع جديد',
    join: 'انضمام',
    schedule: 'جدولة',
    shareScreen: 'مشاركة الشاشة',
    why: 'لماذا زوم؟',
    feature1Title: 'فيديو وصوت عالي الجودة',
    feature1Text: 'اجتماعات واضحة بدون تقطيع',
    feature2Title: 'محادثات الفريق',
    feature2Text: 'قنوات ورسائل مباشرة',
    feature3Title: 'نظام الاتصال',
    feature3Text: 'مكالمات من أي مكان',
    ctaTitle: 'هل أنت مستعد للبدء؟',
    signUp: 'إنشاء حساب مجاني',
    download: 'تحميل التطبيق',
  },
}

export function ZoomHomepage({
  zoomPermissions,
  onZoomPermissionChange,
}: ZoomHomepageProps) {
  const [showPermissions, setShowPermissions] = useState(false)
  const [language, setLanguage] = useState<'en' | 'ar'>('en')

  const isArabic = language === 'ar'

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {showPermissions && (
        <ZoomPermissionsPanel
          onClose={() => setShowPermissions(false)}
          zoomPermissions={zoomPermissions}
          onZoomPermissionChange={onZoomPermissionChange}
          language={language}
        />
      )}

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2 text-sm font-medium">
            <button
              onClick={() => setLanguage('ar')}
              className={`px-3 py-1 rounded-full transition ${
                isArabic
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              عربي
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`px-3 py-1 rounded-full transition ${
                !isArabic
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              EN
            </button>
          </div>

          <button
            onClick={() => setShowPermissions(true)}
            className="flex items-center gap-3 px-6 py-4 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-all"
          >
            <Shield className="w-6 h-6" />
            <span className="text-lg font-medium">
              {TEXT[language].permissions}
            </span>
          </button>
        </div>

        <div className={isArabic ? 'text-right' : 'text-center'}>
          <div className="mb-16">
            <div className="flex justify-center mb-6">
              <div className="bg-blue-600 text-white px-8 py-4 rounded-2xl shadow-lg">
                <h1 className="text-5xl font-bold">
                  {TEXT[language].title}
                </h1>
              </div>
            </div>
            <p className="text-2xl text-gray-700 mb-2">
              {TEXT[language].subtitle1}
            </p>
            <p className="text-xl text-gray-600">
              {TEXT[language].subtitle2}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Action icon={<Video />} title={TEXT[language].newMeeting} />
            <Action icon={<Users />} title={TEXT[language].join} />
            <Action icon={<Calendar />} title={TEXT[language].schedule} />
            <Action icon={<Monitor />} title={TEXT[language].shareScreen} />
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-lg mb-12">
            <h2 className="text-3xl font-bold mb-8">
              {TEXT[language].why}
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Feature
                icon={<Video />}
                title={TEXT[language].feature1Title}
                text={TEXT[language].feature1Text}
              />
              <Feature
                icon={<MessageSquare />}
                title={TEXT[language].feature2Title}
                text={TEXT[language].feature2Text}
              />
              <Feature
                icon={<Phone />}
                title={TEXT[language].feature3Title}
                text={TEXT[language].feature3Text}
              />
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white">
            <h2 className="text-3xl font-bold mb-4">
              {TEXT[language].ctaTitle}
            </h2>
            <div className="flex justify-center gap-4">
              <button className="px-8 py-4 bg-white text-blue-600 rounded-xl font-bold">
                {TEXT[language].signUp}
              </button>
              <button className="px-8 py-4 bg-blue-700 rounded-xl font-bold flex items-center gap-2">
                <Download className="w-5 h-5" />
                {TEXT[language].download}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


function Action({
  icon,
  title,
}: {
  icon: React.ReactNode
  title: string
}) {
  return (
    <button className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition">
      <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
    </button>
  )
}

function Feature({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode
  title: string
  text: string
}) {
  return (
    <div className="text-center">
      <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600">{text}</p>
    </div>
  )
}
