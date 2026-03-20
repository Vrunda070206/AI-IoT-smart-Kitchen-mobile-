import { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { CookingMode } from './components/CookingMode';
import { Analytics } from './components/Analytics';
import { Settings } from './components/Settings';
import { ChefHat, BarChart3, Settings as SettingsIcon, Home } from 'lucide-react';

type View = 'dashboard' | 'cooking' | 'analytics' | 'settings';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [isKitchenActive, setIsKitchenActive] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-purple-50">
      {/* Mobile Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg">Kitchen Assistant</h1>
            <p className="text-xs text-gray-600">Smart IoT System</p>
          </div>
          {isKitchenActive && (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-orange-100 rounded-full">
              <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
              <span className="text-xs text-orange-700">Active</span>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <div className="pb-20">
        {currentView === 'dashboard' && <Dashboard isActive={isKitchenActive} setIsActive={setIsKitchenActive} />}
        {currentView === 'cooking' && <CookingMode />}
        {currentView === 'analytics' && <Analytics />}
        {currentView === 'settings' && <Settings />}
      </div>

      {/* Bottom Navigation - Mobile Optimized */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl z-20 safe-area-bottom">
        <div className="grid grid-cols-4 px-2 py-2">
          <button
            onClick={() => setCurrentView('dashboard')}
            className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all active:scale-95 ${
              currentView === 'dashboard'
                ? 'bg-orange-500 text-white shadow-lg'
                : 'text-gray-600'
            }`}
          >
            <Home size={22} strokeWidth={currentView === 'dashboard' ? 2.5 : 2} />
            <span className="text-[10px] font-medium">Home</span>
          </button>

          <button
            onClick={() => setCurrentView('cooking')}
            className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all active:scale-95 ${
              currentView === 'cooking'
                ? 'bg-orange-500 text-white shadow-lg'
                : 'text-gray-600'
            }`}
          >
            <ChefHat size={22} strokeWidth={currentView === 'cooking' ? 2.5 : 2} />
            <span className="text-[10px] font-medium">Cook</span>
          </button>

          <button
            onClick={() => setCurrentView('analytics')}
            className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all active:scale-95 ${
              currentView === 'analytics'
                ? 'bg-orange-500 text-white shadow-lg'
                : 'text-gray-600'
            }`}
          >
            <BarChart3 size={22} strokeWidth={currentView === 'analytics' ? 2.5 : 2} />
            <span className="text-[10px] font-medium">Stats</span>
          </button>

          <button
            onClick={() => setCurrentView('settings')}
            className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all active:scale-95 ${
              currentView === 'settings'
                ? 'bg-orange-500 text-white shadow-lg'
                : 'text-gray-600'
            }`}
          >
            <SettingsIcon size={22} strokeWidth={currentView === 'settings' ? 2.5 : 2} />
            <span className="text-[10px] font-medium">Settings</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
