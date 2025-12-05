const API_BASE_URL = 'http://localhost:5000';

export const api = {
  // Vegetation
  
  async fetchVegetationData(protectedAreaId, year, season) {
    try {
      // NDVI 
      const ndviResponse = await fetch(`${API_BASE_URL}/api/vegetation/ndvi`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          protectedAreaId, 
          year: parseInt(year), 
          season 
        })
      });
      const ndviData = await ndviResponse.json();
      // climate
      const climateResponse = await fetch(`${API_BASE_URL}/api/climate/seasonal`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          protectedAreaId, 
          year: parseInt(year), 
          season,
          variables: ['temperature', 'precipitation', 'pressure', 'wind']
        })
      });
      const climateData = await climateResponse.json();
      const years = Array.from({length: 5}, (_, i) => parseInt(year) - i);
      const timeSeriesResponse = await fetch(`${API_BASE_URL}/api/vegetation/time-series`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          protectedAreaId, 
          years, 
          season,
          indexType: 'ndvi'
        })
      });
      const timeSeriesData = await timeSeriesResponse.json();

      if (ndviData.success && climateData.success && timeSeriesData.success) {
        return {
          ok: true,
          data: {
            ndvi: timeSeriesData.data?.timeSeries || [],
            climate: climateData.data?.data || [],
            stats: {
              avgNDVI: ndviData.data?.mean || 0,
              tempChange: climateData.data?.temperature?.mean || 0,
              precipChange: climateData.data?.precipitation?.mean || 0,
              vegetationCover: (ndviData.data?.mean * 100) || 0
            }
          }
        };
      } else {
        return {
          ok: false,
          error: ndviData.message || climateData.message || 'Failed to fetch data'
        };
      }
    } catch (error) {
      console.error('API Error:', error);
      return {
        ok: false,
        error: error.message || 'Network error. Make sure backend is running on port 5000.'
      };
    }
  },
  //predictions
  async fetchPredictions(protectedAreaId, year, season) {
    try {
      const years = Array.from({length: 5}, (_, i) => parseInt(year) - i);
      const timeSeriesResponse = await fetch(`${API_BASE_URL}/api/vegetation/time-series`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          protectedAreaId, 
          years, 
          season,
          indexType: 'ndvi'
        })
      });
      const timeSeriesData = await timeSeriesResponse.json();

      if (!timeSeriesData.success) {
        return { ok: false, error: 'Failed to fetch historical data' };
      }
      const analyticsResponse = await fetch(`${API_BASE_URL}/api/analytics/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: timeSeriesData.data?.timeSeries || [],
          forecast_years: 2,
          target_column: 'NDVI'
        })
      });
      const analyticsData = await analyticsResponse.json();

      if (analyticsData.status === 'success') {
        return {
          ok: true,
          data: {
            predictions: analyticsData.data?.forecast || []
          }
        };
      } else {
        return {
          ok: false,
          error: 'Failed to generate predictions'
        };
      }
    } catch (error) {
      console.error('Prediction Error:', error);
      return {
        ok: false,
        error: error.message || 'Failed to fetch predictions'
      };
    }
  },

  // NDVI 
  
  async fetchNDVI(protectedAreaId, year, season) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/vegetation/ndvi`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ protectedAreaId, year: parseInt(year), season })
      });
      return await response.json();
    } catch (error) {
      console.error('NDVI Error:', error);
      return { success: false, message: error.message };
    }
  },

  // EVI 
  
  async fetchEVI(protectedAreaId, year, season) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/vegetation/evi`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ protectedAreaId, year: parseInt(year), season })
      });
      return await response.json();
    } catch (error) {
      console.error('EVI Error:', error);
      return { success: false, message: error.message };
    }
  },
  // SAVI  
  async fetchSAVI(protectedAreaId, year, season, L = 0.5) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/vegetation/savi`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ protectedAreaId, year: parseInt(year), season, L })
      });
      return await response.json();
    } catch (error) {
      console.error('SAVI Error:', error);
      return { success: false, message: error.message };
    }
  },

  // Climate Data
  async fetchClimate(protectedAreaId, year, season, variables = ['temperature', 'precipitation']) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/climate/seasonal`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ protectedAreaId, year: parseInt(year), season, variables })
      });
      return await response.json();
    } catch (error) {
      console.error('Climate Error:', error);
      return { success: false, message: error.message };
    }
  },

  // Climate Trends
  
  async fetchClimateTrends(protectedAreaId, startYear, endYear, variable = 'temperature') {
    try {
      const response = await fetch(`${API_BASE_URL}/api/climate/trends`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ protectedAreaId, startYear, endYear, variable })
      });
      return await response.json();
    } catch (error) {
      console.error('Climate Trends Error:', error);
      return { success: false, message: error.message };
    }
  },

  // Time Series
  
  async fetchTimeSeries(protectedAreaId, years, season, indexType = 'ndvi') {
    try {
      const response = await fetch(`${API_BASE_URL}/api/vegetation/time-series`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ protectedAreaId, years, season, indexType })
      });
      return await response.json();
    } catch (error) {
      console.error('Time Series Error:', error);
      return { success: false, message: error.message };
    }
  },

  // Protected Areas
  
  async getProtectedAreas(filters = {}) {
    try {
      const params = new URLSearchParams(filters);
      const response = await fetch(`${API_BASE_URL}/api/protected-areas?${params}`);
      return await response.json();
    } catch (error) {
      console.error('Protected Areas Error:', error);
      return { success: false, message: error.message };
    }
  },

  async getProtectedAreaDetails(areaId) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/protected-areas/${areaId}`);
      return await response.json();
    } catch (error) {
      console.error('Area Details Error:', error);
      return { success: false, message: error.message };
    }
  },

  async searchProtectedAreas(query, limit = 10) {
    try {
      const params = new URLSearchParams({ q: query, limit });
      const response = await fetch(`${API_BASE_URL}/api/protected-areas/search?${params}`);
      return await response.json();
    } catch (error) {
      console.error('Search Error:', error);
      return { success: false, message: error.message };
    }
  },

  async getProtectedAreaGeometry(areaId) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/protected-areas/${areaId}/geometry`);
      return await response.json();
    } catch (error) {
      console.error('Geometry Error:', error);
      return { success: false, message: error.message };
    }
  },

  async getProtectedAreaBounds(areaId) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/protected-areas/${areaId}/bounds`);
      return await response.json();
    } catch (error) {
      console.error('Bounds Error:', error);
      return { success: false, message: error.message };
    }
  },
  // Imagery
  
  async fetchImagery(payload) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/imagery/fetch`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      return await response.json();
    } catch (error) {
      console.error('Imagery Error:', error);
      return { success: false, message: error.message };
    }
  },

  async checkImageryAvailability(protectedAreaId, year, season) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/imagery/availability`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ protectedAreaId, year, season })
      });
      return await response.json();
    } catch (error) {
      console.error('Imagery Availability Error:', error);
      return { success: false, message: error.message };
    }
  },

  // Image Processing
  async processImage(payload) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/image_processing/process`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      return await response.json();
    } catch (error) {
      console.error('Image Processing Error:', error);
      return { success: false, message: error.message };
    }
  },

  async imageQualityCheck(protectedAreaId, year, season) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/image_processing/quality-check`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ protectedAreaId, year, season })
      });
      return await response.json();
    } catch (error) {
      console.error('Quality Check Error:', error);
      return { success: false, message: error.message };
    }
  },

  async batchProcessImages(protectedAreaIds, year, season, method = 'cloud_mask') {
    try {
      const response = await fetch(`${API_BASE_URL}/api/image_processing/batch`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ protectedAreaIds, year, season, method })
      });
      return await response.json();
    } catch (error) {
      console.error('Batch Processing Error:', error);
      return { success: false, message: error.message };
    }
  },
  // Analytics
  async analyzeTimeSeries(data, forecastYears = 2, targetColumn = 'NDVI') {
    try {
      const response = await fetch(`${API_BASE_URL}/api/analytics/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data, forecast_years: forecastYears, target_column: targetColumn })
      });
      return await response.json();
    } catch (error) {
      console.error('Analytics Error:', error);
      return { status: 'error', message: error.message };
    }
  },

  async generateHeatmap(data) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/analytics/heatmap`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data })
      });
      return await response.json();
    } catch (error) {
      console.error('Heatmap Error:', error);
      return { status: 'error', message: error.message };
    }
  },

  // Zonal Statistics (Async)
  
  async queueZonalStatistics(endpoint, payload) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/zonal-statistics/queue/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      return data.jobId;
    } catch (error) {
      console.error('Queue Error:', error);
      throw error;
    }
  },

  async checkJobStatus(jobId) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/zonal-statistics/queue/status/${jobId}`);
      return await response.json();
    } catch (error) {
      console.error('Job Status Error:', error);
      return { ready: false, error: error.message };
    }
  },

  async pollJobUntilComplete(jobId, maxAttempts = 60, interval = 3000) {
    for (let i = 0; i < maxAttempts; i++) {
      const status = await this.checkJobStatus(jobId);
      
      if (status.ready) {
        if (status.state === 'SUCCESS') {
          return status.result;
        } else {
          throw new Error(status.result?.error || 'Job failed');
        }
      }
      
      await new Promise(resolve => setTimeout(resolve, interval));
    }
    throw new Error('Job timeout: exceeded maximum polling attempts');
  },
  // Export
  
  async exportVegetationReport(reportData) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/export/vegetation-report`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reportData)
      });
      
      if (!response.ok) throw new Error('Export failed');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `vegetation_report_${reportData.protectedAreaId}_${reportData.year}_${reportData.season}.xlsx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      return { success: true };
    } catch (error) {
      console.error('Export Error:', error);
      return { success: false, message: error.message };
    }
  },

  async exportClimateReport(reportData) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/export/climate-report`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reportData)
      });
      
      if (!response.ok) throw new Error('Export failed');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `climate_report_${reportData.protectedAreaId}_${reportData.year}.xlsx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      return { success: true };
    } catch (error) {
      console.error('Export Error:', error);
      return { success: false, message: error.message };
    }
  }
};