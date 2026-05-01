# Deployment Guide

Complete guide to deploying the Smart Mining Platform to production.

## Architecture Overview

```
Frontend (Vercel) → Backend (Render) → ML Model
```

## Frontend Deployment (Vercel)

### Option 1: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to frontend
cd frontend

# Deploy
vercel

# Follow prompts:
# - Link to existing project or create new
# - Set framework preset: Vite
# - Build command: npm run build
# - Output directory: dist
```

### Option 2: Vercel Git Integration

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import repository
4. Select `frontend` folder as root directory
5. Framework: Vite
6. Click Deploy

### Environment Variables

Add in Vercel dashboard:

```
VITE_API_URL=https://your-backend-url.onrender.com/api
```

## Backend Deployment (Render)

### Step 1: Create Web Service

1. Go to [render.com](https://render.com)
2. New → Web Service
3. Connect GitHub repository

### Step 2: Configure Service

```yaml
Name: smart-mining-api
Environment: Python 3
Root Directory: backend
Build Command: pip install -r requirements.txt
Start Command: python app.py
```

### Step 3: Environment Variables

```
FLASK_ENV=production
FLASK_DEBUG=0
PYTHON_VERSION=3.11.0
```

### Step 4: Deploy

Click "Create Web Service"

## Alternative Deployment Options

### Frontend Alternatives

#### Netlify

```bash
cd frontend
npm run build

# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

#### GitHub Pages

```bash
# Add to package.json
"homepage": "https://yourusername.github.io/smart-mining-platform"

# Add deploy script
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}

# Install gh-pages
npm install --save-dev gh-pages

# Deploy
npm run deploy
```

### Backend Alternatives

#### Heroku

```bash
# Create Procfile in backend/
web: python app.py

# Deploy
heroku create smart-mining-api
git subtree push --prefix backend heroku main
```

#### Railway

1. Go to [railway.app](https://railway.app)
2. New Project → Deploy from GitHub
3. Select repository
4. Root directory: `backend`
5. Deploy

#### PythonAnywhere

1. Upload backend files
2. Create virtual environment
3. Install requirements
4. Configure WSGI file
5. Reload web app

## Database Setup (Optional)

### Firebase

```bash
npm install firebase

# Initialize Firebase
firebase init
```

### SQLite

Already works out of the box for local storage

### PostgreSQL

```bash
pip install psycopg2-binary
```

## ML Model Deployment

### Option 1: Include in Backend

- Model is already included (`mine_safety_model.pkl`)
- Deployed automatically with backend

### Option 2: Separate ML Service

```bash
# Create separate service for ML
# Use TensorFlow Serving or FastAPI
```

## DNS Configuration

### Custom Domain

1. **Vercel**: Settings → Domains → Add domain
2. **Render**: Settings → Custom Domains → Add domain

### SSL Certificates

Both Vercel and Render provide automatic SSL

## Monitoring

### Vercel Analytics

```bash
npm install @vercel/analytics

# Add to main.jsx
import { Analytics } from '@vercel/analytics/react'
<Analytics />
```

### Backend Monitoring

```python
# Add logging
import logging
logging.basicConfig(level=logging.INFO)
```

## Performance Optimization

### Frontend

```javascript
// Enable code splitting
import { lazy, Suspense } from "react";

const Safety = lazy(() => import("./pages/Safety"));
```

### Backend

```python
# Add caching
from functools import lru_cache

@lru_cache(maxsize=128)
def get_cached_data():
    return expensive_operation()
```

## Security Checklist

- [ ] Environment variables secured
- [ ] API rate limiting implemented
- [ ] CORS properly configured
- [ ] HTTPS enabled
- [ ] Secrets not in repository
- [ ] Dependencies updated

## CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: cd frontend && npm install
      - run: cd frontend && npm run build
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}

  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-python@v2
      - run: cd backend && pip install -r requirements.txt
      # Add deployment steps
```

## Troubleshooting

### Build Failures

- Check Python/Node versions
- Verify all dependencies in requirements.txt/package.json
- Check build logs for specific errors

### CORS Issues

```python
# Update Flask CORS config
CORS(app, resources={
    r"/api/*": {
        "origins": ["https://your-frontend.vercel.app"]
    }
})
```

### ML Model Not Loading

- Ensure model file is included in deployment
- Check file paths are relative
- Verify pickle version compatibility

## Post-Deployment

### Testing

```bash
# Test frontend
curl https://your-app.vercel.app

# Test backend
curl https://your-api.onrender.com/api/health

# Test API integration
curl https://your-api.onrender.com/api/sensors
```

### Monitoring

- Set up error tracking (Sentry)
- Monitor uptime (UptimeRobot)
- Analytics (Google Analytics)

## Costs

### Free Tiers

- **Vercel**: 100GB bandwidth/month
- **Render**: 750 hours/month free
- **Netlify**: 100GB bandwidth/month

### Scaling Considerations

- Upgrade to paid plans for production traffic
- Consider CDN for static assets
- Database hosting for persistent data

---

**Your app is now live! 🎉**

Share your deployment URL and showcase your STEM project!
