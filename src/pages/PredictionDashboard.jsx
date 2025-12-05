import React, { useState, useEffect } from 'react';
import { Leaf, Thermometer, Droplets, Activity } from 'lucide-react';
import { useNavigate } from "react-router-dom";

import StatCard from '../components/StatCard';
import DashboardControls from '../components/PredictionsControls';
import NDVIChart from '../components/charts/NDVIChart';
import TemperatureChart from '../components/charts/TemperatureChart';
import PrecipitationChart from '../components/charts/PrecipitationChart';
import WindChart from '../components/charts/WindChart';
import HeatMap from '../components/HeatMap';
import ClimateTable from '../components/ClimateTable';

import { api } from '../Services/api';

const PredictionDashboard = () => {
  const [selectedArea, setSelectedArea] = useState('saint-catherine');
  const [selectedYear, setSelectedYear] = useState('2026');
  const [selectedSeason, setSelectedSeason] = useState('all');
  const [selectedLayer, setSelectedLayer] = useState('MSI');
  const [selectedSatellite, setSelectedSatellite] = useState('Sentinel-2');
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate(); 

  const [dashboardData, setDashboardData] = useState({
    ndvi: [],
    climate: [],
    stats: {
      avgNDVI: 0,
      tempChange: 0,
      precipChange: 0,
      vegetationCover: 0
    }
  });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const result = await api.fetchPredictions(selectedArea, selectedYear, selectedSeason);

      if (result.ok) {
        setDashboardData(result.data);
      } else {
        console.error('Failed to fetch data:', result.error);
      }

      setLoading(false);
    };

    fetchData();
  }, [selectedArea, selectedYear, selectedSeason]);

  return (
    <div id='full' className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-emerald-50 p-4 md:p-6 w-full overflow-x-hidden">

      <div className="mb-6 md:mb-8 w-full">
        <h1 className="text-4xl md:text-4xl font-bold text-gray-800 mb-2 flex items-center gap-2 md:gap-3">
          <Leaf className="text-green-600" size={32} />
          Protected Egypt - Future Vision
        </h1>
        <p className="text-md md:text-base text-gray-600">Vegetation & Climate Analysis (2026-2030)</p>

        <div className="mt-3">
          <button 
            onClick={() => navigate("/dashboard")}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
          id='button'
          >
            Go to Dashboard
          </button>
        </div>
        <div className="mt-3">
          <button 
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
          id='xlx'
          >
            Export xlx
          </button>
        </div>
      </div>

      <DashboardControls
        selectedArea={selectedArea}
        setSelectedArea={setSelectedArea}
        selectedYear={selectedYear}
        setSelectedYear={setSelectedYear}
        selectedSeason={selectedSeason}
        setSelectedSeason={setSelectedSeason}
        setSelectedLayer={selectedLayer}
        setSelectedSatellite={selectedSatellite}
        loading={loading}
      />

      {loading && (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-green-600 border-t-transparent"></div>
        </div>
      )}


      {!loading && (
        <>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-4 md:mb-6 w-full">
            <StatCard
              icon={Leaf}
              title="NDVI Forecast:"
              value={dashboardData.stats.avgNDVI.toFixed(3)}
              change={5.2}
              color="green"
            />
            <StatCard
              icon={Activity}
              title="Prectiptaion: "
              value={`${dashboardData.stats.vegetationCover}%`}
              change={3.5}
              color="emerald"
            />
            <StatCard
              icon={Thermometer}
              title="Temperature"
              value={`+${dashboardData.stats.tempChange}°C`}
              change={dashboardData.stats.tempChange}
              color="red"
            />
            <StatCard
              icon={Droplets}
              title="Pressure Mean: "
              value={`${dashboardData.stats.precipChange}%`}
              change={dashboardData.stats.precipChange}
              color="blue"
            />
          </div>

          <div className="mb-4 md:mb-6 w-full">
            <div className="text-2xl flex gap-4 border-b border-gray-200 overflow-x-auto">
              {['overview', 'heatmap', 'climate'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 mr-8 md:px-6 py-2 md:py-3 font-medium transition-colors whitespace-nowrap ${
                    activeTab === tab
                      ? 'text-green-600 border-b-2 border-green-600'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-6 w-full">
              <NDVIChart data={dashboardData.ndvi}/>
              <TemperatureChart data={dashboardData.climate} />
              <PrecipitationChart data={dashboardData.climate} />
              <WindChart data={dashboardData.climate} />
            </div>
          )}

          {activeTab === 'heatmap' && <HeatMap />}

          {activeTab === 'climate' && <ClimateTable data={dashboardData.climate} />}
        </>
      )}
    </div>
  );
};

export default PredictionDashboard;