import React from 'react';
import { Calendar, MapPin, Sun, TrendingUp } from 'lucide-react';
import { Satellite } from 'lucide-react';
import { Layers } from 'lucide-react';

const PredictionControls = ({ 
  selectedArea, 
  setSelectedArea, 
  selectedYear, 
  setSelectedYear, 
  selectedSeason, 
  setSelectedSeason,
  forecastYears,
  setForecastYears,
  selectedSatellite, 
  setSelectedSatellite,
  selectedLayer, 
  setSelectedLayer,
  loading
}) => {
  const protectedAreas = [
    { id: 'saint-catherine', name: 'Saint Catherine' },
    { id: 'ras-mohammed', name: 'Ras Mohammed' },
    { id: 'wadi-el-rayan', name: 'Wadi El-Rayan' },
    { id: 'lake-qarun', name: 'Lake Qarun' },
    { id: 'elba', name: 'Elba' },
  ];

  const satellite = [
    {id: "sentinel-2" , name: "Sentinel-2"},
    {id: "landsat 8/9" , name: "Landsat 8/9"},
    {id: "landsat 7" , name: "Landsat 7"},
    {id: "landsat 5" , name: "Landsat 5"},
  ]
  const layers = [
    {id: "msi" , name: "MSI"},
    {id: "tm" , name: "TM"},
    {id: "modsi" , name: "MODSI"},
  ]

  const seasons = [
    { id: 'all', name: 'All Seasons' },
    { id: 'winter', name: 'Winter' },
    { id: 'spring', name: 'Spring' },
    { id: 'summer', name: 'Summer' },
    { id: 'autumn', name: 'Autumn' },
  ];

  const currentYear = new Date().getFullYear();
  const futureYears = Array.from({ length: 5 }, (_, i) => (currentYear +1 + i).toString());

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6 w-full">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 w-full">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
            <MapPin size={16} />
            Protected Area
          </label>
          <select
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
            disabled={loading}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:opacity-50"
          id='options'
          >
            {protectedAreas.map(area => (
              <option key={area.id} value={area.id}>{area.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
            <Calendar size={16} />
            Target Year
          </label>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            disabled={loading}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:opacity-50"
          id='options'
          >
            {futureYears.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
            <Sun size={16} />
            Season
          </label>
          <select
            value={selectedSeason}
            onChange={(e) => setSelectedSeason(e.target.value)}
            disabled={loading}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:opacity-50"
          id='options'
          >
            {seasons.map(season => (
              <option key={season.id} value={season.id}>{season.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
            <Satellite size={16} />
            Satellite
          </label>
          <select
            value={selectedSatellite}
            onChange={(e) => setSelectedSatellite(e.target.value)}
            disabled={loading}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:opacity-50"
          id='options'
          >
            {satellite.map(s => (
              <option key={s} value={s.id}>{s.name}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
            <Layers size={16} />
            Map Layers
          </label>
          <select
            value={selectedLayer}
            onChange={(e) => setSelectedLayer(e.target.value)}
            disabled={loading}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:opacity-50"
          id='options'
          >
            {layers.map(layer => (
              <option key={layer} value={layer.id}>{layer.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
            <TrendingUp size={16} />
            Forecast Period
          </label>
          <select
            value={forecastYears}
            onChange={(e) => setForecastYears(Number(e.target.value))}
            disabled={loading}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:opacity-50"
          id='options'
          >
            <option value={1}>1 Year</option>
            <option value={2}>2 Years</option>
            <option value={3}>3 Years</option>
            <option value={5}>5 Years</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default PredictionControls;