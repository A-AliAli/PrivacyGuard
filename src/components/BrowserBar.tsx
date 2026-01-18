import { Lock, RefreshCw, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface BrowserBarProps {
  currentUrl?: string;
  onBack?: () => void;
}

export function BrowserBar({ currentUrl = 'https://www.google.com', onBack }: BrowserBarProps) {
  return (
    <div className="bg-white border-b border-gray-200 shadow-sm">
      <div className="flex items-center gap-3 px-4 py-3">
        <div className="flex items-center gap-2">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors touch-manipulation"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors touch-manipulation">
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors touch-manipulation">
            <RefreshCw className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <div className="flex-1 flex items-center gap-3 bg-gray-100 rounded-xl px-4 py-3 mx-2">
          <Lock className="w-4 h-4 text-green-600 flex-shrink-0" />
          <span className="text-gray-700 truncate">
            {currentUrl}
          </span>
        </div>

        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors touch-manipulation">
          <X className="w-5 h-5 text-gray-600" />
        </button>
      </div>
    </div>
  );
}