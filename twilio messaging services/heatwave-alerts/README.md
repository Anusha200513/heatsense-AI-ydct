## Heatwave Alerts – Heatsense AI Messaging Service

A small Node.js service that fetches live weather data for selected Chennai settlements, calculates heat risk, and sends multi-channel alerts (SMS, WhatsApp, and voice calls) using Twilio.

---

## 1. Prerequisites

- **Node.js**: v18+ recommended
- **npm**: comes with Node
- **Twilio account** with:
  - SMS-enabled phone number
  - WhatsApp sandbox or approved WhatsApp sender
- **OpenWeatherMap API key**

---

## 2. Install dependencies

From the `heatwave-alerts` folder:

```bash
cd "heatwave-alerts"
npm install
```

This installs `axios`, `dotenv`, `express`, and `twilio` as defined in `package.json`.

---

## 3. Environment variables

Create a `.env` file in the `heatwave-alerts` folder (same level as `package.json`) with your credentials:

```bash
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token

TWILIO_PHONE_NUMBER=+1234567890          # Twilio SMS/voice number
TWILIO_WHATSAPP_SENDER=whatsapp:+1234567890  # Twilio WhatsApp sender

MY_PHONE=+911234567890                   # Your mobile for SMS/voice alerts
MY_WHATSAPP=+911234567890                # Your WhatsApp number (E.164 format)

OPENWEATHER_API_KEY=your_openweather_api_key
```

> **Note**: Keep `.env` out of version control (add it to `.gitignore` if using Git).

---

## 4. Available scripts / entry points

All scripts are plain Node files; run them directly with `node` from the `heatwave-alerts` directory.

- **Full multi-channel alert system** – fetch weather, calculate risk, send SMS + WhatsApp + voice:

  ```bash
  node full-alert-system.js
  ```

- **Risk engine only (no Twilio)** – fetches weather for all settlements, calculates risk, and prints advice to the console:

  ```bash
  node risk-engine.js
  ```

- **Weather data only (no risk or messaging)** – fetches and logs live weather data:

  ```bash
  node weather.js
  ```

- **Test SMS sending via Twilio**:

  ```bash
  node test-sms.js
  ```

- **Test WhatsApp sending via Twilio**:

  ```bash
  node whatsapp-test.js
  ```

---

## 5. Typical workflow

1. **Set up `.env`** with Twilio and OpenWeather credentials.
2. **Install dependencies**: `npm install`.
3. **Verify connectivity**:
   - Run `node test-sms.js` to confirm SMS works.
   - Run `node whatsapp-test.js` to confirm WhatsApp works.
4. **Run analytics only (optional)**: `node risk-engine.js`.
5. **Run the full alert system**: `node full-alert-system.js`.

---

## 6. Notes / troubleshooting

- If you see **authentication errors** from Twilio, double‑check `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, and the `from` numbers.
- For WhatsApp, ensure your number has joined the Twilio sandbox or is approved for the configured sender.
- If weather calls fail, verify `OPENWEATHER_API_KEY` and that your machine has internet access.
- All scripts log errors to the console with a short message; use these logs to debug misconfiguration.


