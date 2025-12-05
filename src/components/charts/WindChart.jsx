import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Wind } from 'lucide-react';

const WindChart = ({ data }) => (
  <div className="bg-white w-full rounded-xl shadow-lg p-6">
    <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
      <Wind className="text-cyan-600" />
      Wind Speed & Humidity
    </h3>
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="windSpeed" stroke="#06b6d4" strokeWidth={2} name="Wind Speed (m/s)" />
        <Line type="monotone" dataKey="humidity" stroke="#8b5cf6" strokeWidth={2} name="Humidity (%)" />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

export default WindChart;