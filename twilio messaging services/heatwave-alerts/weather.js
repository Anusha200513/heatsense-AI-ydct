require('dotenv').config();
const axios = require('axios');

const settlements = [
  { id: 'kotturpuram', name: 'Kotturpuram', lat: 13.0167, lon: 80.2400 },
  { id: 'saidapet', name: 'Saidapet', lat: 13.0139, lon: 80.2234 },
  { id: 'triplicane', name: 'Triplicane', lat: 13.0605, lon: 80.2778 }
];

async function getLiveWeather() {
  const promises = settlements.map(async (settlement) => {
    try {
      const response = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
        params: {
          lat: settlement.lat,
          lon: settlement.lon,
          appid: process.env.OPENWEATHER_API_KEY,
          units: 'metric'
        }
      });
      
      const data = response.data;
      return {
        ...settlement,
        temp: Math.round(data.main.temp),
        feels_like: Math.round(data.main.feels_like),
        humidity: data.main.humidity,
        wind_speed: data.wind.speed
      };
    } catch (error) {
      console.error(`Error fetching ${settlement.name}:`, error.message);
      return settlement;
    }
  });

  const weatherData = await Promise.all(promises);
  console.log('🌤️ LIVE WEATHER DATA:');
  weatherData.forEach(w => {
    console.log(`${w.name}: ${w.temp}°C (feels ${w.feels_like}°C), Humidity: ${w.humidity}%, Wind: ${w.wind_speed}m/s`);
  });
  return weatherData;
}

getLiveWeather();
