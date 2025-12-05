import React from 'react';

const colorClasses = {
  blue: {
    bg: 'bg-blue-100',
    text: 'text-blue-600'
  },
  green: {
    bg: 'bg-green-100',
    text: 'text-green-600'
  },
  purple: {
    bg: 'bg-purple-100',
    text: 'text-purple-600'
  },
  red: {
    bg: 'bg-red-100',
    text: 'text-red-600'
  },
  emerald: {
    bg: 'bg-emerald-100',
    text: 'text-emerald-600'
  },
  cyan: {
    bg: 'bg-cyan-100',
    text: 'text-cyan-600'
  }
};

const StatCard = ({ icon: Icon, title, value, change, color = 'blue' }) => {
  const colorConfig = colorClasses[color] || colorClasses.blue;
  
  return (
    <div id='container'>
    <div id='card' className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow w-full">
      <div className="flex items-center justify-between mb-3">
        <div className={`p-3 rounded-lg ${colorConfig.bg}`}>
          <Icon className={colorConfig.text} size={24} />
        </div>
        <span className={`text-sm font-semibold ${change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
          {change >= 0 ? '+' : ''}{change}%
        </span>
      </div>
      <h4 className="text-gray-600 text-sm font-medium mb-1">{title}</h4>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
    </div>
  );
};

export default StatCard;