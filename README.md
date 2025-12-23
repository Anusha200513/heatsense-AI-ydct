# ☀️ HeatSense AI: Turning Data into Dignity

> **Chennai's first housing-aware heat resilience platform designed for the "invisible" vulnerable.** > *Built for the Youth Development for Climate Tech (YDCT) by Sustainable Living Lab & Meta.*

## 🚨 The Problem: The "Silent Killer" Inside
In Chennai's informal settlements like **Buckingham Canal** and **Saidapet**, a standard weather app saying "35°C" is a lie. 
For families living under **tin sheets and asbestos roofs**, the indoor temperature is often **3 to 6°C hotter**, turning homes into ovens. 

Generic apps ignore this. **We don't.**

## 💡 What is HeatSense AI?
HeatSense AI is a hyper-local, inclusive web platform that shifts the focus from "outdoor weather" to **"indoor survival."** We combine real-time weather data with user-reported housing profiles to calculate the **True Heat Risk** for the most vulnerable citizens—pregnant women, the elderly, and children.

### 🔥 Key Features (The "Secret Sauce")
* **🏠 Housing-Aware Risk Engine:** Our custom algorithm adds a thermal penalty based on roof type (Metal/Concrete/Asbestos), giving a realistic risk score for slum residents.
* **🗣️ Vernacular Intelligence:** Powered by **Meta's Llama 3** (via Groq), providing medically accurate health advisories in **Tamil, Hindi, and Marathi**.
* **📱 Omni-Channel Alerts (Twilio):** Bridging the digital divide!
    * **Smartphones:** Rich dashboard & push notifications.
    * **Feature Phones:** Automated **SMS & Voice Calls (IVR)** for users without internet.
* **🤝 Community Ecosystem:** Direct integration with **Mahila Housing Trust (MHT)** and **TNDMA** (Govt) for immediate relief and cooling center navigation.
* **⚡ Frugal Innovation:** Engineered with "Gatekeeper" session caching to run smoothly on 2G networks and low-end devices.

## 🛠️ Tech Stack
* **Frontend:** React 18 + Vite (PWA Optimized)
* **Styling:** Tailwind CSS
* **Backend:** Supabase (PostgreSQL + Auth)
* **AI Model:** Llama 3.3-70B (via Groq API)
* **Messaging:** Twilio API (SMS & Voice)
* **Data Sources:** OpenWeatherMap API & OpenStreetMap

## 🚀 Getting Started

### Prerequisites
* Node.js (v16+)
* npm or yarn

### Installation
1.  **Clone the repo**
    ```bash
    git clone [https://github.com/Anusha200513/heatsense-AI-ydct.git](https://github.com/Anusha200513/heatsense-AI-ydct.git)
    cd heatsense-AI-ydct
    ```

2.  **Install dependencies**
    ```bash
    cd webapp
    npm install
    ```

3.  **Set up Environment Variables**
    Create a `.env` file in the root directory and add your keys:
    ```env
    VITE_SUPABASE_URL=your_supabase_url
    VITE_SUPABASE_ANON_KEY=your_supabase_key
    VITE_OPENWEATHER_API_KEY=your_weather_key
    VITE_GROQ_API_KEY=your_groq_key
    ```

4.  **Run the App**
    ```bash
    npm run dev
    ```

## 👥 The Team
Built with ❤️ by **Team EcoLens**:
* **Anusha Gupta** - Project Lead & Backend Architect
* **Hemal Bhirud** - Comms Lead & UI/UX Designer
* **Om Mahale** - Frontend Developer & Geospatial Tech
* **Gagandeep Singh** - Research Lead

## 🙏 Acknowledgements
* **Sustainable Living Lab (SL2)** for the mentorship.
* **Meta** for the platform and open-source models.
* **Mahila Housing Trust** for the ground-truth research on indoor heat stress.

---
*"We don't just predict the heat. We protect the home."*
