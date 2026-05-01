# Backend Configuration

You can configure the backend using environment variables.

## Environment Variables

Create a `.env` file in the backend directory:

```env
# Flask Configuration
FLASK_ENV=development
FLASK_DEBUG=1
FLASK_APP=app.py

# Server Configuration
HOST=0.0.0.0
PORT=5000

# CORS Configuration
CORS_ORIGINS=http://localhost:3000

# ML Model Path (optional)
MODEL_PATH=../ml/mine_safety_model.pkl

# Database (optional, for future use)
DATABASE_URL=sqlite:///mining_platform.db

# Logging Level
LOG_LEVEL=INFO
```

## Production Configuration

For production deployment:

```env
FLASK_ENV=production
FLASK_DEBUG=0
CORS_ORIGINS=https://your-frontend-url.vercel.app
LOG_LEVEL=WARNING
```

## Using Environment Variables

The backend will automatically load environment variables if a `.env` file is present.

To use in code:

```python
import os
from dotenv import load_dotenv

load_dotenv()

debug = os.getenv('FLASK_DEBUG', '0') == '1'
port = int(os.getenv('PORT', 5000))
```

## Configuration Files

Configuration is kept simple for educational purposes. For production, consider:

- Separate config files per environment
- Secret management systems
- Configuration validation
