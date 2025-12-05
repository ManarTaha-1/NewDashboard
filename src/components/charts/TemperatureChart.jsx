import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Thermometer } from 'lucide-react';

const TemperatureChart = ({ data }) => (
  <div className="bg-white w-full rounded-xl shadow-lg p-6">
    <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
      <Thermometer className="text-red-600" />
      Temperature Trends
    </h3>
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Area type="monotone" dataKey="temp" stroke="#ef4444" fill="#fca5a5" name="Temperature (°C)" />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);

export default TemperatureChart;