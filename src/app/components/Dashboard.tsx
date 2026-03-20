import { useState, useEffect } from 'react';
import { 
  Flame, Zap, Wind, Volume2, AlertTriangle, 
  Sparkles, Clock, TrendingDown, CheckCircle2, Bell, ChevronRight
} from 'lucide-react';

interface DashboardProps {
  isActive: boolean;
  setIsActive: (active: boolean) => void;
}

export function Dashboard({ isActive, setIsActive }: DashboardProps) {
  const [time, setTime] = useState(new Date());
  const [temp, setTemp] = useState(28);
  const [gasLevel, setGasLevel] = useState(68);
  const [activeRecipe, setActiveRecipe] = useState<string | null>(null);
  const [cookingTime, setCookingTime] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
      if (isActive) {
        setCookingTime(prev => prev + 1);
        setTemp(prev => Math.min(85, prev + Math.random() * 2));
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [isActive]);

  const recipes = [
    { name: 'Dal Tadka', time: '25 min', emoji: '🍲' },
    { name: 'Paneer Masala', time: '35 min', emoji: '🧈' },
    { name: 'Biryani', time: '45 min', emoji: '🍚' },
    { name: 'Roti', time: '15 min', emoji: '🫓' },
  ];

  const getGreeting = () => {
    const hour = time.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="px-4 py-4 max-w-md mx-auto">
      {/* Greeting Card */}
      <div className="mb-4">
        <h2 className="text-2xl mb-1">{getGreeting()}! 👋</h2>
        <p className="text-sm text-gray-600">
          {time.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' })}
        </p>
      </div>

      {/* Active Cooking Card */}
      {isActive && activeRecipe ? (
        <div className="mb-4 bg-gradient-to-br from-orange-500 to-red-500 rounded-3xl p-5 text-white shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-white/20 rounded-2xl backdrop-blur-sm">
                <Flame className="animate-pulse" size={24} />
              </div>
              <div>
                <p className="text-xs opacity-90">Cooking Now</p>
                <h3 className="text-lg">{activeRecipe}</h3>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3 text-center">
              <Clock size={18} className="mx-auto mb-1" />
              <p className="text-xl">{Math.floor(cookingTime / 60)}:{(cookingTime % 60).toString().padStart(2, '0')}</p>
              <p className="text-[10px] opacity-75">Time</p>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3 text-center">
              <Flame size={18} className="mx-auto mb-1" />
              <p className="text-xl">{Math.round(temp)}°C</p>
              <p className="text-[10px] opacity-75">Temp</p>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3 text-center">
              <Zap size={18} className="mx-auto mb-1" />
              <p className="text-xl">Med</p>
              <p className="text-[10px] opacity-75">Flame</p>
            </div>
          </div>

          <button
            onClick={() => {
              setIsActive(false);
              setActiveRecipe(null);
              setCookingTime(0);
              setTemp(28);
            }}
            className="w-full py-3 bg-white text-orange-600 rounded-2xl font-medium active:scale-95 transition-transform"
          >
            Stop Cooking
          </button>
        </div>
      ) : (
        <div className="mb-4 bg-white rounded-3xl p-6 shadow-md border-2 border-dashed border-gray-300">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-3 bg-orange-100 rounded-full flex items-center justify-center">
              <Sparkles className="text-orange-600" size={32} />
            </div>
            <h3 className="text-lg mb-1">Ready to Cook?</h3>
            <p className="text-sm text-gray-600 mb-4">Select a recipe or start manually</p>
            <button
              onClick={() => {
                setIsActive(true);
                setActiveRecipe('Manual Cooking');
              }}
              className="w-full py-3.5 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-2xl font-medium shadow-lg active:scale-95 transition-transform"
            >
              Start Cooking
            </button>
          </div>
        </div>
      )}

      {/* Quick Stats - Mobile Optimized */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 bg-green-100 rounded-xl">
              <Zap size={18} className="text-green-600" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-600">Gas Level</p>
              <p className="text-xl">{Math.round(gasLevel)}%</p>
            </div>
          </div>
          <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-green-500 transition-all" style={{ width: `${gasLevel}%` }} />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 bg-orange-100 rounded-xl">
              <Flame size={18} className="text-orange-600" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-600">Burner</p>
              <p className="text-xl">{isActive ? 'On' : 'Off'}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-600">
            <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-orange-500 animate-pulse' : 'bg-gray-400'}`} />
            {Math.round(temp)}°C
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 bg-blue-100 rounded-xl">
              <Wind size={18} className="text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-600">Chimney</p>
              <p className="text-xl">Good</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-green-600">
            <CheckCircle2 size={12} />
            Active
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 bg-purple-100 rounded-xl">
              <Volume2 size={18} className="text-purple-600" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-600">Noise</p>
              <p className="text-xl">35 dB</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-green-600">
            <CheckCircle2 size={12} />
            Quiet
          </div>
        </div>
      </div>

      {/* AI Suggestions - Mobile Compact */}
      <div className="mb-4 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-3xl p-5 text-white shadow-lg">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
            <Sparkles size={20} />
          </div>
          <h3 className="text-base font-medium">AI Assistant</h3>
        </div>
        <div className="space-y-2.5">
          {isActive ? (
            <>
              <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3">
                <p className="text-sm mb-1">💡 Perfect! Maintain current flame</p>
                <p className="text-xs opacity-75">Based on temperature</p>
              </div>
              <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3">
                <p className="text-sm mb-1">⏰ Turn off in 8 minutes</p>
                <p className="text-xs opacity-75">AI prediction for {activeRecipe?.toLowerCase()}</p>
              </div>
            </>
          ) : (
            <>
              <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3">
                <p className="text-sm mb-1">🌟 It's {time.getHours() < 14 ? 'lunch' : 'dinner'} time!</p>
                <p className="text-xs opacity-75">Popular: Dal Tadka + Rice</p>
              </div>
              <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3">
                <p className="text-sm mb-1">📊 Gas cylinder: ~12 days left</p>
                <p className="text-xs opacity-75">Schedule refill for next week</p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Quick Recipes - Horizontal Scroll */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-medium">Quick Start</h3>
          <button className="text-xs text-orange-600 flex items-center gap-1">
            View All
            <ChevronRight size={14} />
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 no-scrollbar">
          {recipes.map((recipe, idx) => (
            <button
              key={idx}
              onClick={() => {
                setIsActive(true);
                setActiveRecipe(recipe.name);
              }}
              className="flex-shrink-0 w-36 bg-white rounded-2xl p-4 shadow-sm border border-gray-100 active:scale-95 transition-transform"
            >
              <div className="text-3xl mb-2">{recipe.emoji}</div>
              <h4 className="text-sm font-medium mb-1">{recipe.name}</h4>
              <div className="flex items-center gap-1 text-xs text-gray-600">
                <Clock size={12} />
                {recipe.time}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Safety Status - Compact */}
      <div className="bg-white rounded-3xl p-5 shadow-sm">
        <h3 className="text-base font-medium mb-3">Safety Status</h3>
        <div className="space-y-2.5">
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="text-green-600" size={18} />
              <span className="text-sm">Gas Leak</span>
            </div>
            <span className="text-xs text-green-600 font-medium">Safe</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="text-green-600" size={18} />
              <span className="text-sm">Temperature</span>
            </div>
            <span className="text-xs text-green-600 font-medium">Normal</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="text-green-600" size={18} />
              <span className="text-sm">Air Quality</span>
            </div>
            <span className="text-xs text-green-600 font-medium">Good</span>
          </div>
        </div>
      </div>
    </div>
  );
}
