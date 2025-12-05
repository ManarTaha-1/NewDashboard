import React from 'react';
import { Activity } from 'lucide-react';

const HeatMap = () => {
  const years = Array.from({ length: 43 }, (_, i) => (1983 + i).toString());
  const heatmapYears = years.slice(-10);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  const getColor = (value) => {
    const intensity = Math.floor(value * 255);
    return `rgb(${255 - intensity}, ${intensity}, 100)`;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
        <Activity className="text-green-600" />
        NDVI Heat Map
      </h3>
      <div className="overflow-x-auto">
        <div className="inline-block min-w-full">
          <div className="flex gap-1 mb-2">
            <div className="w-20"></div>
            {months.map(month => (
              <div key={month} className="w-16 text-xs text-center font-medium text-gray-600">
                {month}
              </div>
            ))}
          </div>
          {heatmapYears.map(year => (
            <div key={year} className="flex gap-1 mb-1">
              <div className="w-20 text-sm font-medium text-gray-700 flex items-center">
                {year}
              </div>
              {months.map((month, idx) => {
                const value = 0.3 + Math.random() * 0.5;
                return (
                  <div
                    key={`${year}-${month}`}
                    className="w-16 h-10 rounded flex items-center justify-center text-xs font-medium cursor-pointer hover:scale-110 transition-transform"
                    style={{ backgroundColor: getColor(value) }}
                    title={`${month} ${year}: ${value.toFixed(3)}`}
                  >
                    {value.toFixed(2)}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center gap-4 mt-6">
          <span className="text-sm text-gray-600">Low NDVI</span>
          <div className="flex gap-1">
            {[0, 0.2, 0.4, 0.6, 0.8, 1].map(val => (
              <div
                key={val}
                className="w-12 h-6 rounded"
                style={{ backgroundColor: getColor(val) }}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600">High NDVI</span>
        </div>
      </div>
    </div>
  );
};

export default HeatMap;