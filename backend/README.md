# Backend API

Smart Mining Sustainability Platform - Flask Backend

## Overview

RESTful API backend for the Smart Mining Platform, providing endpoints for sensor data, environmental monitoring, and energy analytics.

## Features

- RESTful API architecture
- Simulated sensor data generation
- Machine learning integration
- CORS enabled for frontend access
- Modular service architecture

## Tech Stack

- Python 3.8+
- Flask 2.3
- Flask-CORS
- scikit-learn (ML)
- NumPy & Pandas

## Installation

```bash
# Create virtual environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate

# Activate (macOS/Linux)
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

## Running the Server

```bash
python app.py
```

Server runs on `http://localhost:5000`

## API Endpoints

### Health Check

```
GET /
GET /api/health
```

### Safety Monitoring

```
GET  /api/sensors              # Current sensor data
GET  /api/sensors/history      # Historical data
POST /api/predict              # ML prediction
GET  /api/alerts               # Active alerts
```

### Environmental Monitoring

```
GET /api/environment           # Current metrics
GET /api/environment/vegetation
GET /api/environment/land-change
GET /api/environment/zones
```

### Energy Analytics

```
GET  /api/energy               # Current metrics
GET  /api/energy/consumption   # Historical data
POST /api/energy/optimize      # Optimization calc
GET  /api/energy/recommendations
```

## Project Structure

```
backend/
├── routes/              # API endpoints
│   ├── sensors.py
│   ├── environment.py
│   └── energy.py
├── services/            # Business logic
│   ├── sensor_service.py
│   ├── ml_service.py
│   ├── environment_service.py
│   └── energy_service.py
├── app.py              # Main Flask app
└── requirements.txt
```

## Service Architecture

Each module has:

1. **Routes**: API endpoint definitions
2. **Service**: Business logic and data processing

Example:

```
routes/sensors.py → services/sensor_service.py
```

## Development

### Adding New Endpoints

1. Create route in `routes/`
2. Implement logic in `services/`
3. Register blueprint in `app.py`

Example:

```python
# routes/new_module.py
from flask import Blueprint

new_bp = Blueprint('new_module', __name__)

@new_bp.route('/new-endpoint')
def get_data():
    return {'data': 'value'}

# app.py
from routes.new_module import new_bp
app.register_blueprint(new_bp, url_prefix='/api')
```

## Testing

```bash
# Test health endpoint
curl http://localhost:5000/api/health

# Test sensor data
curl http://localhost:5000/api/sensors

# Test prediction
curl -X POST http://localhost:5000/api/predict \
  -H "Content-Type: application/json" \
  -d '{"methane":75,"oxygen":17,"temperature":45,"humidity":90}'
```

## Deployment

### Render

1. Create new Web Service
2. Connect GitHub repository
3. Build command: `pip install -r backend/requirements.txt`
4. Start command: `python backend/app.py`

### Heroku

```bash
# Install Heroku CLI
heroku create smart-mining-api
git push heroku main
```

## Environment Variables

For production, set:

```
FLASK_ENV=production
FLASK_DEBUG=0
```

## Error Handling

All endpoints return consistent error format:

```json
{
  "error": "Error message",
  "status": 400
}
```

## CORS Configuration

CORS is enabled for all origins in development. For production:

```python
CORS(app, resources={r"/api/*": {"origins": "https://your-frontend.com"}})
```
