# Smart Mining Sustainability Platform

<div align="center">

![Mining Platform](https://img.shields.io/badge/STEM-Project-blue)
![Python](https://img.shields.io/badge/Python-3.8+-green)
![React](https://img.shields.io/badge/React-18.2-blue)
![Flask](https://img.shields.io/badge/Flask-2.3-black)
![License](https://img.shields.io/badge/License-MIT-yellow)

A comprehensive multi-module STEM platform demonstrating how AI, environmental monitoring, and energy optimization technologies can support safer and more sustainable mining operations.

[Features](#features) • [Demo](#demo) • [Installation](#installation) • [Architecture](#architecture) • [API Documentation](#api-documentation)

</div>

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Installation](#installation)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Machine Learning](#machine-learning)
- [Project Structure](#project-structure)
- [Screenshots](#screenshots)
- [Future Enhancements](#future-enhancements)
- [Contributing](#contributing)
- [License](#license)

---

## 🌟 Overview

The **Smart Mining Sustainability Platform** is an integrated solution that combines three critical aspects of modern mining operations:

1. **AI-Based Mine Safety Monitoring** - Real-time sensor monitoring with machine learning-powered risk prediction
2. **Drone Mapping & Environmental Monitoring** - Vegetation analysis and land change tracking using GIS concepts
3. **Smart Energy Efficiency Analytics** - Energy optimization with renewable integration recommendations

This project is designed for:

- STEM competitions and science fairs
- Scholarship portfolios
- Educational demonstrations
- GitHub showcase projects

---

## ✨ Features

### Module 1: AI-Based Mine Safety Monitoring

- **Real-time Sensor Simulation**: Monitors methane, oxygen, temperature, humidity, vibration, and smoke levels
- **ML-Powered Predictions**: Random Forest classifier predicts safety risk levels (Safe, Warning, Danger)
- **Smart Alerts System**: Automated danger detection with actionable recommendations
- **Historical Trend Analysis**: 24-hour sensor data visualization
- **Interactive Dashboard**: Live charts and sensor cards with color-coded status indicators

### Module 2: Environmental Monitoring

- **Interactive GIS Map**: Leaflet.js-powered visualization of mining zones and vegetation areas
- **NDVI Vegetation Analysis**: Simulated vegetation health classification (Healthy, Moderate, Degraded)
- **Land Change Comparison**: Before/after mining impact assessment
- **Environmental Metrics**: Real-time tracking of vegetation health and land degradation
- **Zone Mapping**: Color-coded environmental zones with detailed statistics

### Module 3: Energy Efficiency Analytics

- **Energy Consumption Tracking**: Daily and historical energy usage monitoring
- **Renewable Integration**: Solar and wind energy percentage tracking
- **Carbon Footprint Analysis**: Real-time CO₂ emissions calculations
- **Optimization Calculator**: Interactive tool to simulate renewable energy scenarios
- **AI Recommendations**: Smart suggestions for energy efficiency improvements
- **Cost Savings Analysis**: Financial impact of renewable energy adoption

---

## 🛠 Technology Stack

### Frontend

- **React 18.2** - Modern UI library
- **Tailwind CSS** - Utility-first styling
- **Recharts** - Interactive data visualizations
- **Leaflet.js** - Interactive mapping
- **Vite** - Fast build tool
- **Axios** - HTTP client

### Backend

- **Python 3.8+** - Core programming language
- **Flask 2.3** - Lightweight web framework
- **Flask-CORS** - Cross-origin resource sharing

### Machine Learning

- **scikit-learn** - ML algorithms
- **NumPy** - Numerical computing
- **Pandas** - Data manipulation
- **Random Forest** - Classification algorithm

### Deployment Options

- **Frontend**: Vercel, Netlify, GitHub Pages
- **Backend**: Render, Heroku, Railway
- **Database**: Firebase, SQLite (extensible)

---

## 🏗 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend (React)                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Safety  │  │  Environ │  │  Energy  │  │   Home   │   │
│  │Dashboard │  │Dashboard │  │Dashboard │  │   Page   │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└────────────────────┬────────────────────────────────────────┘
                     │ REST API
┌────────────────────┴────────────────────────────────────────┐
│                  Backend (Flask)                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   Sensors    │  │ Environment  │  │    Energy    │     │
│  │   Routes     │  │    Routes    │  │    Routes    │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   Sensor     │  │   Environ    │  │    Energy    │     │
│  │   Service    │  │   Service    │  │   Service    │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└────────────────────┬────────────────────────────────────────┘
                     │
┌────────────────────┴────────────────────────────────────────┐
│              Machine Learning Module                        │
│  ┌──────────────────────────────────────────────────┐      │
│  │   Random Forest Classifier (mine_safety_model)   │      │
│  │   Features: methane, oxygen, temp, humidity      │      │
│  │   Output: safe, warning, danger                  │      │
│  └──────────────────────────────────────────────────┘      │
└─────────────────────────────────────────────────────────────┘
```

---

## 📦 Installation

### Prerequisites

- **Python 3.8+**
- **Node.js 16+**
- **npm or yarn**

### Step 1: Clone Repository

```bash
git clone https://github.com/yourusername/smart-mining-platform.git
cd smart-mining-platform
```

### Step 2: Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### Step 3: Train ML Model

```bash
cd ../ml
python train_model.py
```

This will:

- Generate synthetic training data (2000 samples)
- Train Random Forest classifier
- Save model as `mine_safety_model.pkl`
- Display model accuracy (~95%)

### Step 4: Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# or with yarn
yarn install
```

### Step 5: Run Application

**Terminal 1 - Backend:**

```bash
cd backend
python app.py
```

Backend runs on `http://localhost:5000`

**Terminal 2 - Frontend:**

```bash
cd frontend
npm run dev
```

Frontend runs on `http://localhost:3000`

---

## 🚀 Usage

1. **Access the application** at `http://localhost:3000`

2. **Navigate through modules:**
   - **Home**: Overview and key statistics
   - **Mine Safety**: Real-time sensor monitoring and AI predictions
   - **Environment**: Interactive maps and vegetation analysis
   - **Energy**: Consumption tracking and optimization

3. **Explore features:**
   - View live sensor data updates (every 5 seconds)
   - Check AI safety predictions and recommendations
   - Analyze environmental zones on the map
   - Use the energy optimization calculator
   - Review AI-generated energy recommendations

---

## 📚 API Documentation

### Base URL

```
http://localhost:5000/api
```

### Mine Safety Endpoints

#### Get Current Sensor Data

```http
GET /api/sensors
```

**Response:**

```json
{
  "methane": 45,
  "oxygen": 19,
  "temperature": 32,
  "humidity": 75,
  "vibration": "medium",
  "smoke": 20,
  "status": "warning",
  "timestamp": "2026-05-11T10:30:00"
}
```

#### Get Sensor History

```http
GET /api/sensors/history?hours=24
```

#### Predict Safety Risk

```http
POST /api/predict
Content-Type: application/json

{
  "methane": 74,
  "oxygen": 17,
  "temperature": 42,
  "humidity": 91
}
```

**Response:**

```json
{
  "prediction": "danger",
  "confidence": 94.5,
  "recommendations": [
    "IMMEDIATE EVACUATION REQUIRED",
    "Critical methane levels - activate emergency ventilation"
  ]
}
```

#### Get Active Alerts

```http
GET /api/alerts
```

### Environmental Endpoints

#### Get Environmental Metrics

```http
GET /api/environment
```

**Response:**

```json
{
  "vegetation_health": 72,
  "land_degradation": 18,
  "risk_level": "moderate",
  "total_monitored_area_km2": 31.7
}
```

#### Get Vegetation Analysis

```http
GET /api/environment/vegetation
```

#### Get Land Change Data

```http
GET /api/environment/land-change
```

#### Get Environmental Zones

```http
GET /api/environment/zones
```

### Energy Endpoints

#### Get Energy Metrics

```http
GET /api/energy
```

**Response:**

```json
{
  "daily_consumption": 1420,
  "solar_percentage": 30,
  "wind_percentage": 15,
  "renewable_energy_kwh": 639,
  "fossil_fuel_kwh": 781,
  "carbon_emissions": 390.5,
  "efficiency_score": 81.2
}
```

#### Get Consumption History

```http
GET /api/energy/consumption?days=7
```

#### Optimize Energy Mix

```http
POST /api/energy/optimize
Content-Type: application/json

{
  "solar_percentage": 35,
  "wind_percentage": 25
}
```

#### Get AI Recommendations

```http
GET /api/energy/recommendations
```

---

## 🤖 Machine Learning

### Model Details

**Algorithm**: Random Forest Classifier

**Features** (Input):

- Methane level (0-100%)
- Oxygen level (0-21%)
- Temperature (°C)
- Humidity (0-100%)

**Target** (Output):

- `safe` - Normal operating conditions
- `warning` - Elevated risk, increased monitoring
- `danger` - Critical conditions, evacuation required

**Performance**:

- Training samples: 2000
- Test accuracy: ~95%
- Algorithm: 100 decision trees, max depth 10

### Training Process

```python
# Features
X = [methane, oxygen, temperature, humidity]

# Target classes
y = ['safe', 'warning', 'danger']

# Model
RandomForestClassifier(n_estimators=100, max_depth=10)
```

### Feature Importance

1. **Methane** - Highest importance (explosive gas detection)
2. **Oxygen** - Critical for breathability
3. **Temperature** - Heat-related hazards
4. **Humidity** - Environmental comfort and equipment function

---

## 📁 Project Structure

```
smart-mining-platform/
│
├── frontend/                    # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   └── layout/
│   │   │       └── Layout.jsx  # Main layout component
│   │   ├── pages/
│   │   │   ├── Home.jsx        # Home page
│   │   │   ├── Safety.jsx      # Safety dashboard
│   │   │   ├── Environment.jsx # Environment dashboard
│   │   │   └── Energy.jsx      # Energy dashboard
│   │   ├── services/
│   │   │   └── api.js          # API client
│   │   ├── App.jsx             # Main app component
│   │   ├── main.jsx            # Entry point
│   │   └── index.css           # Tailwind styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── backend/                     # Flask backend
│   ├── routes/
│   │   ├── sensors.py          # Safety endpoints
│   │   ├── environment.py      # Environmental endpoints
│   │   └── energy.py           # Energy endpoints
│   ├── services/
│   │   ├── sensor_service.py   # Sensor data simulation
│   │   ├── ml_service.py       # ML predictions
│   │   ├── environment_service.py
│   │   └── energy_service.py
│   ├── app.py                  # Flask app
│   └── requirements.txt
│
├── ml/                          # Machine learning
│   ├── train_model.py          # Training script
│   ├── mine_safety_model.pkl   # Trained model
│   ├── datasets/               # Training data
│   └── README.md
│
├── docs/                        # Documentation
│   ├── screenshots/            # Application screenshots
│   ├── architecture/           # Architecture diagrams
│   └── reports/                # Technical reports
│
├── .gitignore
└── README.md
```

---

## 📸 Screenshots

### Home Dashboard

![Home Dashboard](docs/screenshots/home.png)
_Overview of all three modules with key statistics_

### Mine Safety Monitoring

![Safety Dashboard](docs/screenshots/safety.png)
_Real-time sensor monitoring with AI predictions_

### Environmental Monitoring

![Environment Dashboard](docs/screenshots/environment.png)
_Interactive map and vegetation analysis_

### Energy Efficiency

![Energy Dashboard](docs/screenshots/energy.png)
_Energy consumption tracking and optimization_

---

## 🚧 Future Enhancements

### Phase 1: Real IoT Integration

- [ ] Connect to actual sensor hardware (Arduino, Raspberry Pi)
- [ ] MQTT protocol integration
- [ ] Real-time data streaming

### Phase 2: Advanced Computer Vision

- [ ] Helmet detection using YOLOv8
- [ ] Fire and smoke detection
- [ ] Worker safety monitoring

### Phase 3: Satellite Imagery

- [ ] Integration with Sentinel-2 satellite data
- [ ] Real NDVI calculations
- [ ] Time-series land change analysis

### Phase 4: Enhanced ML

- [ ] Predictive maintenance models
- [ ] Anomaly detection
- [ ] Deep learning for complex patterns

### Phase 5: Mobile & IoT

- [ ] React Native mobile app
- [ ] Push notifications
- [ ] Offline mode support

### Phase 6: Enterprise Features

- [ ] Multi-user authentication (JWT)
- [ ] Role-based access control
- [ ] Data export and reporting
- [ ] Compliance tracking

---

## 🎓 Educational Value

This project demonstrates:

1. **Full-Stack Development**: React frontend + Flask backend
2. **Machine Learning**: Data generation, model training, deployment
3. **Data Visualization**: Charts, graphs, and interactive maps
4. **API Design**: RESTful architecture
5. **Environmental Science**: NDVI, land change analysis
6. **Sustainability**: Renewable energy, carbon footprint
7. **Safety Engineering**: Risk assessment, alert systems

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Authors

**STEM Student Team**

- Project developed for STEM competition 2026
- Demonstrates AI, IoT, and sustainability concepts

---

## 🙏 Acknowledgments

- **scikit-learn** for machine learning capabilities
- **React** and **Tailwind CSS** for modern UI
- **Leaflet.js** for interactive mapping
- **Recharts** for data visualization
- Open-source community for inspiration and tools

---

## 📞 Support

For questions or support:

- Create an issue in the GitHub repository
- Email: your-email@example.com

---

<div align="center">

**Built with ❤️ for a sustainable future**

⭐ Star this repository if you find it helpful!

</div>
