import { Bell, Shield, Wifi, Globe, Smartphone, Mail, Phone, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [soundAlerts, setSoundAlerts] = useState(true);
  const [autoShutoff, setAutoShutoff] = useState(true);

  const ToggleSwitch = ({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) => (
    <button
      onClick={onToggle}
      className={`w-12 h-7 rounded-full transition-all active:scale-95 ${
        enabled ? 'bg-orange-500' : 'bg-gray-300'
      }`}
    >
      <div className={`w-5 h-5 bg-white rounded-full transition-transform shadow-md ${
        enabled ? 'translate-x-6' : 'translate-x-1'
      }`} />
    </button>
  );

  return (
    <div className="px-4 py-4 max-w-md mx-auto">
      <div className="mb-4">
        <h2 className="text-2xl font-medium mb-1">Settings</h2>
        <p className="text-sm text-gray-600">Customize your kitchen</p>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-3xl p-5 shadow-md mb-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 bg-blue-100 rounded-xl">
            <Bell className="text-blue-600" size={20} />
          </div>
          <h3 className="text-base font-medium">Notifications</h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between py-2">
            <div className="flex-1 pr-4">
              <p className="text-sm font-medium mb-0.5">Push Notifications</p>
              <p className="text-xs text-gray-600">Get alerts on your phone</p>
            </div>
            <ToggleSwitch enabled={notifications} onToggle={() => setNotifications(!notifications)} />
          </div>

          <div className="h-px bg-gray-200" />

          <div className="flex items-center justify-between py-2">
            <div className="flex-1 pr-4">
              <p className="text-sm font-medium mb-0.5">Sound Alerts</p>
              <p className="text-xs text-gray-600">Audible warnings</p>
            </div>
            <ToggleSwitch enabled={soundAlerts} onToggle={() => setSoundAlerts(!soundAlerts)} />
          </div>

          <div className="h-px bg-gray-200" />

          <div className="flex items-center justify-between py-2">
            <div className="flex-1 pr-4">
              <p className="text-sm font-medium mb-0.5">Gas Leak Alerts</p>
              <p className="text-xs text-gray-600">Instant notification</p>
            </div>
            <ToggleSwitch enabled={true} onToggle={() => {}} />
          </div>
        </div>
      </div>

      {/* Safety Settings */}
      <div className="bg-white rounded-3xl p-5 shadow-md mb-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 bg-red-100 rounded-xl">
            <Shield className="text-red-600" size={20} />
          </div>
          <h3 className="text-base font-medium">Safety</h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between py-2">
            <div className="flex-1 pr-4">
              <p className="text-sm font-medium mb-0.5">Auto Shut-off</p>
              <p className="text-xs text-gray-600">After 30 min inactivity</p>
            </div>
            <ToggleSwitch enabled={autoShutoff} onToggle={() => setAutoShutoff(!autoShutoff)} />
          </div>

          <div className="h-px bg-gray-200" />

          <button className="flex items-center justify-between w-full py-2 active:bg-gray-50 rounded-lg transition-colors">
            <div>
              <p className="text-sm font-medium mb-0.5">Temperature Limit</p>
              <p className="text-xs text-gray-600">Alert when exceeds</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-700">80°C</span>
              <ChevronRight size={18} className="text-gray-400" />
            </div>
          </button>

          <div className="h-px bg-gray-200" />

          <button className="flex items-center justify-between w-full py-2 active:bg-gray-50 rounded-lg transition-colors">
            <div>
              <p className="text-sm font-medium mb-0.5">Emergency Contact</p>
              <p className="text-xs text-gray-600">For critical alerts</p>
            </div>
            <ChevronRight size={18} className="text-gray-400" />
          </button>
        </div>
      </div>

      {/* Device & Connectivity */}
      <div className="bg-white rounded-3xl p-5 shadow-md mb-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 bg-green-100 rounded-xl">
            <Wifi className="text-green-600" size={20} />
          </div>
          <h3 className="text-base font-medium">Device</h3>
        </div>

        <div className="space-y-4">
          <button className="flex items-center justify-between w-full py-2 active:bg-gray-50 rounded-lg transition-colors">
            <div>
              <p className="text-sm font-medium mb-0.5">Wi-Fi Network</p>
              <p className="text-xs text-green-600">Connected to "Home"</p>
            </div>
            <ChevronRight size={18} className="text-gray-400" />
          </button>

          <div className="h-px bg-gray-200" />

          <button className="flex items-center justify-between w-full py-2 active:bg-gray-50 rounded-lg transition-colors">
            <div>
              <p className="text-sm font-medium mb-0.5">Sensors</p>
              <p className="text-xs text-gray-600">5 sensors active</p>
            </div>
            <ChevronRight size={18} className="text-gray-400" />
          </button>

          <div className="h-px bg-gray-200" />

          <button className="flex items-center justify-between w-full py-2 active:bg-gray-50 rounded-lg transition-colors">
            <div>
              <p className="text-sm font-medium mb-0.5">Firmware</p>
              <p className="text-xs text-gray-600">v2.4.1 - Up to date</p>
            </div>
            <ChevronRight size={18} className="text-gray-400" />
          </button>
        </div>
      </div>

      {/* Preferences */}
      <div className="bg-white rounded-3xl p-5 shadow-md mb-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 bg-purple-100 rounded-xl">
            <Globe className="text-purple-600" size={20} />
          </div>
          <h3 className="text-base font-medium">Preferences</h3>
        </div>

        <div className="space-y-4">
          <button className="flex items-center justify-between w-full py-2 active:bg-gray-50 rounded-lg transition-colors">
            <div>
              <p className="text-sm font-medium mb-0.5">Language</p>
              <p className="text-xs text-gray-600">Display language</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-700">English</span>
              <ChevronRight size={18} className="text-gray-400" />
            </div>
          </button>

          <div className="h-px bg-gray-200" />

          <button className="flex items-center justify-between w-full py-2 active:bg-gray-50 rounded-lg transition-colors">
            <div>
              <p className="text-sm font-medium mb-0.5">Temperature Unit</p>
              <p className="text-xs text-gray-600">Display preference</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-700">Celsius</span>
              <ChevronRight size={18} className="text-gray-400" />
            </div>
          </button>
        </div>
      </div>

      {/* Support */}
      <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-3xl p-6 shadow-lg text-white mb-4">
        <h3 className="text-lg font-medium mb-2">Need Help?</h3>
        <p className="text-sm opacity-90 mb-5">Our support team is here</p>
        
        <div className="space-y-2.5">
          <button className="w-full bg-white/20 backdrop-blur-sm rounded-2xl p-4 active:bg-white/30 transition-all text-left flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-xl">
              <Phone size={18} />
            </div>
            <div>
              <p className="text-sm font-medium">Call Support</p>
              <p className="text-xs opacity-75">1800-XXX-XXXX</p>
            </div>
          </button>
          
          <button className="w-full bg-white/20 backdrop-blur-sm rounded-2xl p-4 active:bg-white/30 transition-all text-left flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-xl">
              <Mail size={18} />
            </div>
            <div>
              <p className="text-sm font-medium">Email Us</p>
              <p className="text-xs opacity-75">support@kitchen.ai</p>
            </div>
          </button>
          
          <button className="w-full bg-white/20 backdrop-blur-sm rounded-2xl p-4 active:bg-white/30 transition-all text-left flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-xl">
              <Smartphone size={18} />
            </div>
            <div>
              <p className="text-sm font-medium">WhatsApp Chat</p>
              <p className="text-xs opacity-75">Quick response</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
