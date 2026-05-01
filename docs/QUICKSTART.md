# Quick Start Guide

Get the Smart Mining Platform running in under 5 minutes!

## Prerequisites

- Python 3.8+ installed
- Node.js 16+ installed
- Terminal/Command Prompt

## Step-by-Step Setup

### 1️⃣ Backend Setup (2 minutes)

```bash
# Navigate to backend folder
cd backend

# Create virtual environment
python -m venv venv

# Activate it
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install Python packages
pip install -r requirements.txt

# Start the backend server
python app.py
```

✅ Backend should be running on `http://localhost:5000`

### 2️⃣ Train ML Model (1 minute)

Open a **new terminal**:

```bash
# Navigate to ML folder
cd ml

# Train the model
python train_model.py
```

✅ You should see "Training Complete!" and ~95% accuracy

### 3️⃣ Frontend Setup (2 minutes)

Open a **new terminal**:

```bash
# Navigate to frontend folder
cd frontend

# Install Node packages
npm install

# Start development server
npm run dev
```

✅ Frontend should be running on `http://localhost:3000`

### 4️⃣ Access the Application

Open your browser and go to:

```
http://localhost:3000
```

## What You'll See

1. **Home Page** - Overview dashboard with 3 modules
2. **Mine Safety** - Real-time sensor monitoring (updates every 5 seconds!)
3. **Environment** - Interactive map with vegetation zones
4. **Energy** - Consumption charts and optimization calculator

## Quick Test

1. Click "Mine Safety" in navigation
2. Watch sensor values update automatically
3. Check the AI prediction box for risk assessment
4. Try the Energy optimization calculator

## Troubleshooting

### Backend won't start

```bash
# Make sure virtual environment is activated
# Check if port 5000 is free
```

### Frontend won't start

```bash
# Try deleting node_modules and reinstalling
rm -rf node_modules
npm install
```

### Model not found

```bash
# Make sure you ran the training script
cd ml
python train_model.py
```

## Next Steps

- Explore all three dashboards
- Modify sensor thresholds in `backend/services/sensor_service.py`
- Customize the UI in `frontend/src/pages/`
- Read the full README.md for detailed documentation

## Need Help?

- Check the main README.md
- Review API documentation
- Create an issue on GitHub

---

**Happy coding! 🚀**
