# API Reference

Complete API documentation for the Smart Mining Sustainability Platform.

## Base URL

**Development**: `http://localhost:5000/api`  
**Production**: `https://your-api.onrender.com/api`

## Authentication

Currently, the API is public and does not require authentication. For production:

```http
Authorization: Bearer YOUR_TOKEN
```

---

## Health Endpoints

### Check API Status

```http
GET /
GET /api/health
```

**Response 200:**

```json
{
  "status": "healthy",
  "service": "mining-platform-api"
}
```

---

## Mine Safety Module

### Get Current Sensor Data

```http
GET /api/sensors
```

Returns simulated real-time sensor readings.

**Response 200:**

```json
{
  "methane": 45,
  "oxygen": 19,
  "temperature": 32,
  "humidity": 75,
  "vibration": "medium",
  "smoke": 20,
  "status": "warning",
  "timestamp": "2026-05-11T10:30:00.000Z"
}
```

**Fields:**

- `methane` (number): Methane gas percentage (0-100)
- `oxygen` (number): Oxygen level percentage (0-21)
- `temperature` (number): Temperature in Celsius
- `humidity` (number): Humidity percentage (0-100)
- `vibration` (string): Vibration level: "low", "medium", "high"
- `smoke` (number): Smoke particle level (0-100)
- `status` (string): Overall status: "safe", "warning", "danger"
- `timestamp` (string): ISO 8601 datetime

---

### Get Sensor History

```http
GET /api/sensors/history?hours=24
```

**Query Parameters:**

- `hours` (number, optional): Number of hours of history. Default: 24

**Response 200:**

```json
{
  "data": [
    {
      "timestamp": "2026-05-11T09:00:00.000Z",
      "methane": 35,
      "oxygen": 20,
      "temperature": 28,
      "humidity": 65,
      "smoke": 15
    }
    // ... more data points
  ],
  "count": 24
}
```

---

### Predict Safety Risk

```http
POST /api/predict
Content-Type: application/json
```

**Request Body:**

```json
{
  "methane": 74,
  "oxygen": 17,
  "temperature": 42,
  "humidity": 91
}
```

**Required Fields:**

- `methane` (number): Methane percentage
- `oxygen` (number): Oxygen percentage
- `temperature` (number): Temperature in Celsius
- `humidity` (number): Humidity percentage

**Response 200:**

```json
{
  "prediction": "danger",
  "confidence": 94.5,
  "recommendations": [
    "IMMEDIATE EVACUATION REQUIRED",
    "Critical methane levels - activate emergency ventilation",
    "Oxygen supply compromised - restore immediately"
  ]
}
```

**Response 400 (Invalid Input):**

```json
{
  "error": "Missing required fields",
  "required": ["methane", "oxygen", "temperature", "humidity"]
}
```

---

### Get Active Alerts

```http
GET /api/alerts
```

**Response 200:**

```json
{
  "alerts": [
    {
      "type": "danger",
      "sensor": "Methane",
      "message": "Critical methane levels detected: 75%",
      "action": "Evacuate area immediately"
    }
  ],
  "count": 1,
  "timestamp": "2026-05-11T10:30:00.000Z"
}
```

---

## Environmental Module

### Get Environmental Metrics

```http
GET /api/environment
```

**Response 200:**

```json
{
  "vegetation_health": 72,
  "land_degradation": 18,
  "risk_level": "moderate",
  "total_monitored_area_km2": 31.7,
  "timestamp": "2026-05-11T10:30:00.000Z"
}
```

---

### Get Vegetation Analysis

```http
GET /api/environment/vegetation
```

**Response 200:**

```json
{
  "healthy_vegetation": {
    "percentage": 65,
    "area_km2": 20.6,
    "ndvi_range": "0.6 - 0.9",
    "status": "Healthy"
  },
  "moderate_vegetation": {
    "percentage": 25,
    "area_km2": 7.9,
    "ndvi_range": "0.3 - 0.6",
    "status": "Moderate"
  },
  "sparse_vegetation": {
    "percentage": 10,
    "area_km2": 3.2,
    "ndvi_range": "0.0 - 0.3",
    "status": "Degraded"
  },
  "overall_health_score": 72
}
```

---

### Get Land Change Data

```http
GET /api/environment/land-change
```

**Response 200:**

```json
{
  "before_mining": {
    "year": 2020,
    "vegetation_cover": 85,
    "forest_area_km2": 28.5,
    "grassland_area_km2": 12.3,
    "barren_land_km2": 2.1
  },
  "after_mining": {
    "year": 2026,
    "vegetation_cover": 68,
    "forest_area_km2": 22.1,
    "grassland_area_km2": 9.7,
    "barren_land_km2": 6.8
  },
  "changes": {
    "vegetation_loss_percentage": 20,
    "forest_loss_km2": 6.4,
    "grassland_loss_km2": 2.6,
    "new_barren_land_km2": 4.7
  },
  "impact_assessment": "Moderate environmental impact detected. Restoration efforts recommended."
}
```

---

### Get Environmental Zones

```http
GET /api/environment/zones
```

**Response 200:**

```json
{
  "zones": {
    "mining_area": {
      "name": "Active Mining Zone",
      "coordinates": [
        [-23.5505, 46.6333],
        [-23.5605, 46.6433]
      ],
      "area_km2": 12.5,
      "status": "active"
    },
    "vegetation_zone_1": {
      "name": "Northern Forest",
      "coordinates": [
        [-23.5305, 46.6233],
        [-23.5405, 46.6333]
      ],
      "area_km2": 8.3,
      "health": "healthy"
    }
  },
  "center": [-23.5755, 46.6383],
  "zoom_level": 12
}
```

---

## Energy Module

### Get Energy Metrics

```http
GET /api/energy
```

**Response 200:**

```json
{
  "daily_consumption": 1420,
  "solar_percentage": 30,
  "wind_percentage": 15,
  "renewable_energy_kwh": 639,
  "fossil_fuel_kwh": 781,
  "carbon_emissions": 390.5,
  "efficiency_score": 81.2,
  "timestamp": "2026-05-11T10:30:00.000Z"
}
```

---

### Get Consumption History

```http
GET /api/energy/consumption?days=7
```

**Query Parameters:**

- `days` (number, optional): Number of days. Default: 7

**Response 200:**

```json
{
  "data": [
    {
      "date": "2026-05-05",
      "consumption": 1350,
      "solar_percentage": 28,
      "wind_percentage": 16,
      "renewable_kwh": 594,
      "carbon_emissions": 378
    }
  ],
  "days": 7
}
```

---

### Optimize Energy Mix

```http
POST /api/energy/optimize
Content-Type: application/json
```

**Request Body:**

```json
{
  "solar_percentage": 35,
  "wind_percentage": 25
}
```

**Response 200:**

```json
{
  "current": {
    "consumption": 1350,
    "renewable_percentage": 40,
    "carbon_emissions": 405,
    "monthly_cost": 4860
  },
  "optimized": {
    "consumption": 1350,
    "renewable_percentage": 60,
    "carbon_emissions": 270,
    "monthly_cost": 4230
  },
  "savings": {
    "carbon_reduction_kg": 135,
    "carbon_reduction_percentage": 33.3,
    "monthly_cost_savings": 630,
    "annual_cost_savings": 7560
  }
}
```

---

### Get AI Recommendations

```http
GET /api/energy/recommendations
```

**Response 200:**

```json
{
  "recommendations": [
    {
      "priority": "high",
      "category": "Solar Energy",
      "recommendation": "Increase solar panel capacity by 15%",
      "potential_savings": "$12,000 annually",
      "carbon_reduction": "25 tons CO2/year"
    }
  ],
  "total_potential_savings": 28500,
  "total_carbon_reduction": 60,
  "timestamp": "2026-05-11T10:30:00.000Z"
}
```

---

## Error Responses

### 400 Bad Request

```json
{
  "error": "Invalid request parameters",
  "details": "Expected numeric value for 'hours'"
}
```

### 404 Not Found

```json
{
  "error": "Endpoint not found"
}
```

### 500 Internal Server Error

```json
{
  "error": "Internal server error",
  "message": "An unexpected error occurred"
}
```

---

## Rate Limiting

Currently no rate limiting is enforced. For production deployment, consider:

```
Rate Limit: 100 requests per minute per IP
Headers:
  X-RateLimit-Limit: 100
  X-RateLimit-Remaining: 95
  X-RateLimit-Reset: 1620000000
```

---

## CORS

CORS is enabled for all origins in development. Production should restrict:

```
Access-Control-Allow-Origin: https://your-frontend.vercel.app
Access-Control-Allow-Methods: GET, POST, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
```

---

## Webhooks (Future)

Planned webhook support for real-time alerts:

```http
POST https://your-webhook-url.com/alerts
Content-Type: application/json

{
  "event": "danger_detected",
  "sensor": "methane",
  "value": 75,
  "timestamp": "2026-05-11T10:30:00.000Z"
}
```

---

## SDKs & Client Libraries

### JavaScript/TypeScript

```javascript
import axios from "axios";

const client = axios.create({
  baseURL: "http://localhost:5000/api",
});

const sensors = await client.get("/sensors");
```

### Python

```python
import requests

BASE_URL = 'http://localhost:5000/api'

response = requests.get(f'{BASE_URL}/sensors')
data = response.json()
```

---

**For support, create an issue on GitHub or contact the development team.**
