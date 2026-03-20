import { TrendingUp, TrendingDown, Zap, Clock, Flame, DollarSign, ChevronDown } from 'lucide-react';

export function Analytics() {
  const weekData = [
    { day: 'Mon', usage: 45 },
    { day: 'Tue', usage: 52 },
    { day: 'Wed', usage: 38 },
    { day: 'Thu', usage: 65 },
    { day: 'Fri', usage: 55 },
    { day: 'Sat', usage: 70 },
    { day: 'Sun', usage: 60 },
  ];

  const popularDishes = [
    { name: 'Roti/Chapati', count: 35, trend: 'up', emoji: '🫓' },
    { name: 'Tea/Coffee', count: 42, trend: 'up', emoji: '☕' },
    { name: 'Dal & Rice', count: 28, trend: 'up', emoji: '🍲' },
    { name: 'Sabzi', count: 22, trend: 'down', emoji: '🥘' },
  ];

  const maxUsage = Math.max(...weekData.map(d => d.usage));

  return (
    <div className="px-4 py-4 max-w-md mx-auto">
      <div className="mb-4">
        <h2 className="text-2xl font-medium mb-1">Analytics</h2>
        <p className="text-sm text-gray-600">Your cooking insights</p>
      </div>

      {/* Summary Cards - 2x2 Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 bg-blue-100 rounded-xl">
              <Zap className="text-blue-600" size={18} />
            </div>
            <span className="text-xs text-green-600 flex items-center gap-1">
              <TrendingDown size={12} />
              12%
            </span>
          </div>
          <p className="text-2xl font-bold mb-0.5">2.4 kg</p>
          <p className="text-xs text-gray-600">Gas Used</p>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 bg-orange-100 rounded-xl">
              <Flame className="text-orange-600" size={18} />
            </div>
            <span className="text-xs text-green-600 flex items-center gap-1">
              <TrendingUp size={12} />
              8%
            </span>
          </div>
          <p className="text-2xl font-bold mb-0.5">18 hrs</p>
          <p className="text-xs text-gray-600">Cook Time</p>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 bg-green-100 rounded-xl">
              <Clock className="text-green-600" size={18} />
            </div>
            <span className="text-xs text-gray-600">Avg</span>
          </div>
          <p className="text-2xl font-bold mb-0.5">2.5 hrs</p>
          <p className="text-xs text-gray-600">Daily Avg</p>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 bg-purple-100 rounded-xl">
              <DollarSign className="text-purple-600" size={18} />
            </div>
            <span className="text-xs text-green-600 flex items-center gap-1">
              <TrendingDown size={12} />
              ₹45
            </span>
          </div>
          <p className="text-2xl font-bold mb-0.5">₹385</p>
          <p className="text-xs text-gray-600">Monthly</p>
        </div>
      </div>

      {/* Weekly Chart - Mobile Optimized */}
      <div className="bg-white rounded-3xl p-5 shadow-md mb-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-medium">Weekly Usage</h3>
            <p className="text-xs text-gray-600">Cooking time (min)</p>
          </div>
          <button className="px-3 py-1.5 bg-gray-100 rounded-xl text-xs flex items-center gap-1">
            This Week
            <ChevronDown size={14} />
          </button>
        </div>

        <div className="flex items-end justify-between gap-2 h-48">
          {weekData.map((data, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center gap-2">
              <div className="relative flex-1 w-full flex items-end">
                <div 
                  className="w-full bg-gradient-to-t from-orange-500 to-orange-300 rounded-t-lg active:from-orange-600 active:to-orange-400 transition-all relative group"
                  style={{ height: `${(data.usage / maxUsage) * 100}%` }}
                >
                  <div className="absolute -top-7 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-2 py-0.5 rounded text-xs opacity-0 group-active:opacity-100 transition-opacity whitespace-nowrap">
                    {data.usage}m
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-600">{data.day.slice(0, 1)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Dishes */}
      <div className="bg-white rounded-3xl p-5 shadow-md mb-4">
        <h3 className="text-base font-medium mb-4">Most Cooked</h3>
        <div className="space-y-3">
          {popularDishes.map((dish, idx) => (
            <div key={idx} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-100 to-red-100 rounded-xl flex items-center justify-center text-lg">
                  {dish.emoji}
                </div>
                <div>
                  <p className="text-sm font-medium">{dish.name}</p>
                  <p className="text-xs text-gray-600">{dish.count} times</p>
                </div>
              </div>
              <div>
                {dish.trend === 'up' ? (
                  <TrendingUp className="text-green-500" size={18} />
                ) : (
                  <TrendingDown className="text-red-500" size={18} />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Efficiency Score */}
      <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl p-6 shadow-lg text-white">
        <h3 className="text-lg font-medium mb-4">Efficiency Score</h3>
        
        <div className="text-center py-4 mb-5">
          <div className="relative inline-block">
            <svg className="w-32 h-32 transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="10"
                fill="none"
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="white"
                strokeWidth="10"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 56}`}
                strokeDashoffset={`${2 * Math.PI * 56 * (1 - 0.85)}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-4xl font-bold">85%</span>
            </div>
          </div>
          <p className="text-lg mt-3 mb-1">Excellent!</p>
          <p className="text-sm opacity-90">Efficient cooking</p>
        </div>
        
        <div className="space-y-2.5">
          <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3.5 flex items-center justify-between">
            <span className="text-sm">Gas Optimization</span>
            <span className="text-sm font-medium">92%</span>
          </div>
          <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3.5 flex items-center justify-between">
            <span className="text-sm">Time Management</span>
            <span className="text-sm font-medium">81%</span>
          </div>
          <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3.5 flex items-center justify-between">
            <span className="text-sm">Safety Score</span>
            <span className="text-sm font-medium">95%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
