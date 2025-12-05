import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Droplets } from 'lucide-react';

const PrecipitationChart = ({ data }) => (
  <div className="bg-white rounded-xl w-full shadow-lg p-6">
    <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
      <Droplets className="text-blue-600" />
      Precipitation
    </h3>
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Area type="monotone" dataKey="precipitation" stroke="#3b82f6" fill="#93c5fd" name="Precipitation (mm)" />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);

export default PrecipitationChart;