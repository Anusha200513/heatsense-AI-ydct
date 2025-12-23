require('dotenv').config();
const axios = require('axios');

const settlements = [
  { id: 'kotturpuram', name: 'Kotturpuram', lat: 13.0167, lon: 80.2400 },
  { id: 'saidapet', name: 'Saidapet', lat: 13.0139, lon: 80.2234 },
  { id: 'triplicane', name: 'Triplicane', lat: 13.0605, lon: 80.2778 }
];

async function getLiveWeather() {
  const promises = settlements.map(async (settlement) => {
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
  });

  return await Promise.all(promises);
}

function calculateRisk(weather) {
  let risk = 'Normal';
  
  // Step 1: Base risk from feels_like
  if (weather.feels_like >= 42) risk = 'Very High';
  else if (weather.feels_like >= 38) risk = 'High';
  else if (weather.feels_like >= 35) risk = 'Caution';
  
  // Step 2: Humidity adjustment (coastal Chennai logic)
  if (weather.humidity >= 70 && weather.feels_like >= 35) {
    if (risk === 'Caution') risk = 'High';
    else if (risk === 'High') risk = 'Very High';
  }
  
  // Step 3: Wind relief (sea breeze)
  if (weather.wind_speed >= 6 && weather.humidity < 70) {
    if (risk === 'High') risk = 'Caution';
    else if (risk === 'Very High') risk = 'High';
  }
  
  return risk;
}

function getAdvice(risk) {
  const advice = {
    'Normal': 'வெப்ப நிலை: இயல்பு. வழக்கமான பாதுகாப்புடன் செயல்களைத் தொடரவும்.',
    'Caution': 'வெப்ப நிலை: எச்சரிக்கை. நிறைய தண்ணீர் குடிக்கவும். மதியம் 12-3 மணி வரை வெளியில் குறைவாக இருக்கவும்.',
    'High': 'வெப்ப நிலை: அதிகம்! 11 AM-4 PM வெளியில் வேலை தவிர்க்கவும். குழந்தைகள், பெரியவர்கள் உள்ளேயே இருக்கவும்.',
    'Very High': 'வெப்ப நிலை: மிக ஆபத்து! வெளியில் செல்ல வேண்டாம். தலைசுற்றல் இருந்தால் 104 அழைக்கவும்.'
  };
  return advice[risk] || advice.Normal;
}

async function analyzeRisk() {
  console.log('🔥 ANALYZING HEAT RISK...\n');
  
  const weatherData = await getLiveWeather();
  
  const risks = weatherData.map(w => {
    const riskLevel = calculateRisk(w);
    return { ...w, risk: riskLevel, advice: getAdvice(riskLevel) };
  });
  
  console.log('📊 HEAT RISK SUMMARY:');
  risks.forEach(r => {
    console.log(`\n${r.name}:`);
    console.log(`  🌡️  Temp: ${r.temp}°C (feels ${r.feels_like}°C)`);
    console.log(`  💧 Humidity: ${r.humidity}%`);
    console.log(`  💨 Wind: ${r.wind_speed}m/s`);
    console.log(`  🚨 RISK: ${r.risk}`);
    console.log(`  💡 Advice: ${r.advice}`);
  });
  
  return risks;
}

analyzeRisk();
