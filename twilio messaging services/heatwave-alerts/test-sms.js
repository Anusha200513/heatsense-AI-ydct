require('dotenv').config();
const twilio = require('twilio');

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

async function testSMS() {
  try {
    const message = await client.messages.create({
      body: '🧪 TEST: Twilio SMS working! This is dynamic message.',
      from: process.env.TWILIO_PHONE_NUMBER,
      to: process.env.MY_PHONE
    });
    console.log('✅ SMS sent! SID:', message.sid);
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

testSMS();
