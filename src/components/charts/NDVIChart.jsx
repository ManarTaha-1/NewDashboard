import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Leaf } from 'lucide-react';

const NDVIChart = ({ data }) => (
  <div className="bg-white rounded-xl shadow-lg p-6 w-full">
    <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
      <Leaf className="text-green-600" />
      Vegetation Index (NDVI & EVI)
    </h3>
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis domain={[0, 1]} />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="ndvi" stroke="#16a34a" strokeWidth={2} name="NDVI" />
        <Line type="monotone" dataKey="evi" stroke="#0891b2" strokeWidth={2} name="EVI" />

      </LineChart>
    </ResponsiveContainer>
  </div>
);

export default NDVIChart;