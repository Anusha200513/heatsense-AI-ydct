require('dotenv').config();
const twilio = require('twilio');
const axios = require('axios');

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

const settlements = [
  { id: 'kotturpuram', name: 'Kotturpuram ☀️', lat: 13.0167, lon: 80.2400 },
  { id: 'saidapet', name: 'Saidapet ☀️', lat: 13.0139, lon: 80.2234 },
  { id: 'triplicane', name: 'Triplicane ☀️', lat: 13.0605, lon: 80.2778 }
];

async function getLiveWeather(settlement) {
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
}

function calculateRisk(weather) {
  let risk = 'Normal';
  
  // Winter testing thresholds (production: 42/38/35)
  if (weather.feels_like >= 27) risk = 'Very High';
  else if (weather.feels_like >= 25) risk = 'High';
  else if (weather.feels_like >= 23) risk = 'Caution';
  
  if (weather.humidity >= 70 && weather.feels_like >= 23) {
    if (risk === 'Caution') risk = 'High';
    else if (risk === 'High') risk = 'Very High';
  }
  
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

async function sendSMS(settlementName, weather, risk) {
  const dynamicMessage = `${settlementName}: ${weather.temp}°C (feels ${weather.feels_like}°C) - ${risk} 🚨\n${getAdvice(risk)}`;
  
  try {
    const message = await client.messages.create({
      body: dynamicMessage,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: process.env.MY_PHONE
    });
    console.log(`📱 SMS → ${settlementName}: ${risk}`);
  } catch (error) {
    console.error(`❌ SMS failed:`, error.message);
  }
}

async function sendWhatsApp(settlementName, weather, risk) {
  const dynamicMessage = `🌡️ ${settlementName}\n${weather.temp}°C (feels ${weather.feels_like}°C)\n🚨 ${risk}\n\n${getAdvice(risk)}`;
  
  try {
    const message = await client.messages.create({
      body: dynamicMessage,
      from: process.env.TWILIO_WHATSAPP_SENDER,
      to: `whatsapp:${process.env.MY_WHATSAPP}`
    });
    console.log(`💬 WhatsApp → ${settlementName}: ${risk}`);
  } catch (error) {
    console.error(`❌ WhatsApp failed:`, error.message);
  }
}

async function sendVoiceCall(settlementName, risk) {
    const voiceMessage = `${settlementName} வெப்ப அலர்ட்! Risk level ${risk}. Stay indoors. Drink water frequently. Protect children and elderly. Dizziness? Call 104 emergency.`;
    
    try {
      const call = await client.calls.create({
        twiml: `<Response><Say voice="alice" language="en-IN">${voiceMessage}</Say></Response>`,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: process.env.MY_PHONE
      });
      console.log(`☎️  Voice → ${settlementName}: ${risk}`);
    } catch (error) {
      console.error(`❌ Voice failed:`, error.message);
    }
  }
  

async function fullHeatwaveSystem() {
  console.log('🔥🔥🔥 COMPLETE HEATWAVE ALERT SYSTEM (SMS + WhatsApp) 🔥🔥🔥\n');
  
  for (const settlement of settlements) {
    console.log(`📍 Checking ${settlement.name}...`);
    
    const weather = await getLiveWeather(settlement);
    const risk = calculateRisk(weather);
    
    console.log(`   ${weather.temp}°C (feels ${weather.feels_like}°C) → ${risk}`);
    
    // Send alerts for Caution/High/Very High (testing mode)
    if (risk === 'Caution' || risk === 'High' || risk === 'Very High') {
        await sendSMS(settlement.name, weather, risk);
        await sendWhatsApp(settlement.name, weather, risk);
        await sendVoiceCall(settlement.name, risk);  // ← NEW VOICE CALL
        console.log(`   ✅ SMS + WhatsApp + VOICE sent!`);        
    } else {
      console.log(`   ℹ️  Normal - No alerts needed`);
    }
    
    console.log('─'.repeat(50));
  }
  
  console.log('\n🎉 SYSTEM COMPLETE! Check your SMS & WhatsApp!');
}

fullHeatwaveSystem();
