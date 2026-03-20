import { useState } from 'react';
import { Flame, Timer, ThermometerSun, Volume2, Play, Pause, RotateCcw, Plus, Minus } from 'lucide-react';

export function CookingMode() {
  const [flameLevel, setFlameLevel] = useState(50);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [timerMinutes, setTimerMinutes] = useState(10);
  const [selectedDish, setSelectedDish] = useState('');

  const indianDishes = [
    { name: 'Dal', time: 20, emoji: '🍲' },
    { name: 'Rice', time: 15, emoji: '🍚' },
    { name: 'Sabzi', time: 15, emoji: '🥘' },
    { name: 'Roti', time: 10, emoji: '🫓' },
    { name: 'Paneer', time: 25, emoji: '🧈' },
    { name: 'Biryani', time: 45, emoji: '🍛' },
  ];

  const getFlameText = () => {
    if (flameLevel < 33) return 'Low';
    if (flameLevel < 66) return 'Medium';
    return 'High';
  };

  return (
    <div className="px-4 py-4 max-w-md mx-auto">
      {/* Dish Selection */}
      <div className="mb-4">
        <h3 className="text-base font-medium mb-3">What are you cooking?</h3>
        <div className="grid grid-cols-3 gap-2.5">
          {indianDishes.map((dish, idx) => (
            <button
              key={idx}
              onClick={() => {
                setSelectedDish(dish.name);
                setTimerMinutes(dish.time);
              }}
              className={`p-3 rounded-2xl border-2 transition-all active:scale-95 ${
                selectedDish === dish.name
                  ? 'border-orange-500 bg-orange-50 shadow-md'
                  : 'border-gray-200 bg-white'
              }`}
            >
              <div className="text-2xl mb-1">{dish.emoji}</div>
              <p className="text-xs font-medium">{dish.name}</p>
              <p className="text-[10px] text-gray-500">{dish.time}m</p>
            </button>
          ))}
        </div>
      </div>

      {/* Flame Control - Large & Touch Friendly */}
      <div className="mb-4 bg-gradient-to-br from-orange-500 to-red-500 rounded-3xl p-6 text-white shadow-xl">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm">
            <Flame size={28} />
          </div>
          <div>
            <h3 className="text-lg font-medium">Flame Control</h3>
            <p className="text-xs opacity-90">Adjust heat intensity</p>
          </div>
        </div>

        <div className="mb-6">
          {/* Large Flame Indicator */}
          <div className="text-center mb-4">
            <div className="w-24 h-24 mx-auto mb-3 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Flame size={48} className={flameLevel > 50 ? 'animate-pulse' : ''} />
            </div>
            <p className="text-4xl font-bold mb-1">{flameLevel}%</p>
            <p className="text-sm opacity-90">{getFlameText()} Heat</p>
          </div>

          {/* Slider */}
          <input
            type="range"
            min="0"
            max="100"
            value={flameLevel}
            onChange={(e) => setFlameLevel(Number(e.target.value))}
            className="w-full h-3 bg-white/20 rounded-full appearance-none cursor-pointer accent-white"
            style={{
              background: `linear-gradient(to right, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.4) ${flameLevel}%, rgba(255,255,255,0.1) ${flameLevel}%, rgba(255,255,255,0.1) 100%)`
            }}
          />
          
          <div className="flex justify-between text-xs mt-2 opacity-75">
            <span>Low</span>
            <span>Medium</span>
            <span>High</span>
          </div>
        </div>

        {/* Quick Flame Buttons */}
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => setFlameLevel(25)}
            className="py-3 bg-white/20 rounded-2xl hover:bg-white/30 transition-all backdrop-blur-sm active:scale-95 font-medium"
          >
            Low
          </button>
          <button
            onClick={() => setFlameLevel(50)}
            className="py-3 bg-white/20 rounded-2xl hover:bg-white/30 transition-all backdrop-blur-sm active:scale-95 font-medium"
          >
            Medium
          </button>
          <button
            onClick={() => setFlameLevel(75)}
            className="py-3 bg-white/20 rounded-2xl hover:bg-white/30 transition-all backdrop-blur-sm active:scale-95 font-medium"
          >
            High
          </button>
        </div>
      </div>

      {/* Timer - Large Touch Targets */}
      <div className="mb-4 bg-white rounded-3xl p-6 shadow-md">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-3 bg-blue-100 rounded-2xl">
            <Timer className="text-blue-600" size={24} />
          </div>
          <div>
            <h3 className="text-lg font-medium">Cooking Timer</h3>
            <p className="text-xs text-gray-600">Auto shut-off</p>
          </div>
        </div>

        {/* Big Timer Display */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-4">
            <button
              onClick={() => setTimerMinutes(Math.max(1, timerMinutes - 5))}
              className="w-14 h-14 bg-gray-100 rounded-full active:scale-95 transition-all flex items-center justify-center"
            >
              <Minus size={24} className="text-gray-700" />
            </button>
            
            <div className="min-w-[120px]">
              <p className="text-5xl font-bold text-orange-600 mb-1">{timerMinutes}</p>
              <p className="text-sm text-gray-600">minutes</p>
            </div>
            
            <button
              onClick={() => setTimerMinutes(timerMinutes + 5)}
              className="w-14 h-14 bg-gray-100 rounded-full active:scale-95 transition-all flex items-center justify-center"
            >
              <Plus size={24} className="text-gray-700" />
            </button>
          </div>
        </div>

        {/* Timer Controls */}
        <div className="flex gap-3">
          <button
            onClick={() => setIsTimerActive(!isTimerActive)}
            className={`flex-1 py-4 rounded-2xl transition-all active:scale-95 flex items-center justify-center gap-2 font-medium ${
              isTimerActive
                ? 'bg-orange-500 text-white shadow-lg'
                : 'bg-orange-100 text-orange-600'
            }`}
          >
            {isTimerActive ? <Pause size={20} /> : <Play size={20} />}
            {isTimerActive ? 'Pause' : 'Start'}
          </button>
          <button
            onClick={() => {
              setIsTimerActive(false);
              setTimerMinutes(10);
            }}
            className="px-6 py-4 bg-gray-100 text-gray-700 rounded-2xl active:scale-95 transition-all"
          >
            <RotateCcw size={20} />
          </button>
        </div>
      </div>

      {/* Temperature & Sound - Side by Side */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white rounded-3xl p-5 shadow-md">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2.5 bg-orange-100 rounded-xl">
              <ThermometerSun className="text-orange-600" size={20} />
            </div>
            <div>
              <h3 className="text-xs text-gray-600">Temperature</h3>
            </div>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold mb-1">
              {Math.round(20 + (flameLevel / 100) * 75)}°C
            </p>
            <p className="text-xs text-gray-600">
              {flameLevel < 50 ? 'Normal' : flameLevel < 75 ? 'Warm' : 'Hot'}
            </p>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden mt-3">
            <div
              className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 transition-all"
              style={{ width: `${(20 + (flameLevel / 100) * 75)}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 shadow-md">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2.5 bg-purple-100 rounded-xl">
              <Volume2 className="text-purple-600" size={20} />
            </div>
            <div>
              <h3 className="text-xs text-gray-600">Sound Level</h3>
            </div>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold mb-1">38 dB</p>
            <p className="text-xs text-gray-600">Quiet</p>
          </div>
          <div className="flex items-center gap-1.5 mt-3">
            <div className="flex-1 h-2 bg-green-500 rounded-full" />
            <div className="flex-1 h-2 bg-green-500 rounded-full" />
            <div className="flex-1 h-2 bg-gray-200 rounded-full" />
            <div className="flex-1 h-2 bg-gray-200 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
