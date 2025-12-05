export const getMockData = (showPrediction = false) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  const ndviData = months.map((month, index) => ({
    month,
    ndvi: 0.5 + (Math.sin(index / 2) * 0.2),
    evi: 0.4 + (Math.sin(index / 2) * 0.15),
    predicted: showPrediction ? 0.55 + (Math.sin((index + 1) / 2) * 0.18) : null
  }));

  const climateData = months.map((month, index) => ({
    month,
    temp: 20 + (Math.sin(index / 2) * 10),
    precipitation: 20 + (Math.cos(index / 2) * 15),
    windSpeed: 10 + (Math.sin(index / 3) * 5),
    humidity: 50 + (Math.cos(index / 3) * 20)
  }));

  return {
    ndvi: ndviData,
    climate: climateData,
    stats: {
      avgNDVI: 0.65,
      tempChange: 2.3,
      precipChange: -15,
      vegetationCover: 45
    }
  };
};