import { Search, Settings } from 'lucide-react'
import { useState } from 'react'

interface GoogleHomepageProps {
  onSearch: (text: string) => void
  onOpenPermissions: () => void
}

export function GoogleHomepage({
  onSearch,
  onOpenPermissions,
}: GoogleHomepageProps) {
  const [searchText, setSearchText] = useState('')

  return (
    <div className="flex flex-col items-center justify-center h-[calc(100vh-64px)] bg-white relative">
      
      <div className="absolute top-6 right-6 flex items-center gap-3">
        
        <div className="relative group">
          <button className="p-3 bg-white rounded-full shadow hover:bg-gray-100 transition">
            <Settings className="w-5 h-5 text-gray-700" />
          </button>

          <div
            className="
              absolute right-full mr-3 top-1/2 -translate-y-1/2
              flex items-center gap-2 px-4 py-2 rounded-full
              bg-gray-800 text-white text-sm font-medium
              opacity-0 translate-x-2
              group-hover:opacity-100 group-hover:translate-x-0
              transition-all duration-200
              pointer-events-none whitespace-nowrap
            "
          >
            <Settings className="w-4 h-4" />
            إعدادات الصفحة
          </div>
        </div>

        <button
          onClick={onOpenPermissions}
          className="px-6 py-3 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition"
        >
          Permissions
        </button>
      </div>

      <h1 className="text-6xl font-bold mb-10 select-none">
        <span className="text-blue-500">G</span>
        <span className="text-red-500">o</span>
        <span className="text-yellow-500">o</span>
        <span className="text-blue-500">g</span>
        <span className="text-green-500">l</span>
        <span className="text-red-500">e</span>
      </h1>

      <div className="w-full max-w-xl flex items-center border border-gray-300 rounded-full px-5 py-3 shadow-sm hover:shadow transition">
        <Search className="text-gray-400 mr-3" />
        <input
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              onSearch(searchText)
            }
          }}
          placeholder="Search Google"
          className="flex-1 outline-none text-lg"
        />
      </div>

      <button
        onClick={() => onSearch(searchText)}
        className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Google Search
      </button>
    </div>
  )
}
