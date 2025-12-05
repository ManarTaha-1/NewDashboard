import React from 'react';

const ClimateTable = ({ data }) => (
  <div className="bg-white rounded-xl shadow-lg p-6">
    <h3 className="text-xl font-bold mb-4 text-gray-800">Climate Variables Summary</h3>
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Month</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Temperature (°C)</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Precipitation (mm)</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Wind Speed (m/s)</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Humidity (%)</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((item, idx) => (
            <tr key={idx} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.month}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.temp.toFixed(1)}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.precipitation.toFixed(1)}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.windSpeed.toFixed(1)}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.humidity.toFixed(1)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default ClimateTable;