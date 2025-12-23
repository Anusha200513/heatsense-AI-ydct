require('dotenv').config();
const twilio = require('twilio');

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

async function testWhatsApp() {
  try {
    const message = await client.messages.create({
      body: '🚀 WHATSAPP TEST: Your heatwave system now works on WhatsApp too!\n\nKotturpuram: 28°C (feels 31°C) - Very High 🚨\nமிக ஆபத்து! உள்ளேயே இருக்கவும்.',
      from: process.env.TWILIO_WHATSAPP_SENDER,  // WhatsApp sender
      to: `whatsapp:${process.env.MY_WHATSAPP}`   // Your WhatsApp
    });
    console.log('✅ WhatsApp sent! SID:', message.sid);
  } catch (error) {
    console.error('❌ WhatsApp error:', error.message);
  }
}

testWhatsApp();
