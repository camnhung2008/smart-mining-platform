# Machine Learning Module

This directory contains the machine learning components for mine safety prediction.

## Contents

- `train_model.py` - Training script for the Random Forest classifier
- `mine_safety_model.pkl` - Trained model (generated after running train_model.py)
- `datasets/` - Training datasets

## Training the Model

```bash
cd ml
python train_model.py
```

This will:

1. Generate synthetic training data
2. Train a Random Forest classifier
3. Evaluate model performance
4. Save the trained model as `mine_safety_model.pkl`

## Model Details

**Algorithm:** Random Forest Classifier

**Features:**

- Methane level (%)
- Oxygen level (%)
- Temperature (°C)
- Humidity (%)

**Target Classes:**

- Safe - Normal operating conditions
- Warning - Elevated risk, increased monitoring needed
- Danger - Critical conditions, evacuation required

**Expected Accuracy:** ~95%
