"""
Mine Safety ML Model Training Script
Trains a classifier to predict mine safety risk levels
"""

import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, accuracy_score
import pickle
import os

def generate_training_data(n_samples=1000):
    """
    Generate synthetic training data for mine safety classification
    Features: methane, oxygen, temperature, humidity
    Target: safe, warning, danger
    """
    np.random.seed(42)
    data = []
    
    # Generate SAFE conditions (40% of data)
    for _ in range(int(n_samples * 0.4)):
        data.append({
            'methane': np.random.randint(5, 40),
            'oxygen': np.random.randint(19, 21),
            'temperature': np.random.randint(18, 30),
            'humidity': np.random.randint(40, 70),
            'status': 'safe'
        })
    
    # Generate WARNING conditions (35% of data)
    for _ in range(int(n_samples * 0.35)):
        methane = np.random.randint(40, 70)
        oxygen = np.random.randint(18, 20)
        temperature = np.random.randint(30, 45)
        humidity = np.random.randint(70, 90)
        
        data.append({
            'methane': methane,
            'oxygen': oxygen,
            'temperature': temperature,
            'humidity': humidity,
            'status': 'warning'
        })
    
    # Generate DANGER conditions (25% of data)
    for _ in range(int(n_samples * 0.25)):
        # High methane OR low oxygen OR high temp = danger
        scenario = np.random.choice(['high_methane', 'low_oxygen', 'high_temp', 'combined'])
        
        if scenario == 'high_methane':
            data.append({
                'methane': np.random.randint(70, 95),
                'oxygen': np.random.randint(18, 21),
                'temperature': np.random.randint(25, 50),
                'humidity': np.random.randint(50, 95),
                'status': 'danger'
            })
        elif scenario == 'low_oxygen':
            data.append({
                'methane': np.random.randint(30, 80),
                'oxygen': np.random.randint(15, 18),
                'temperature': np.random.randint(25, 45),
                'humidity': np.random.randint(50, 90),
                'status': 'danger'
            })
        elif scenario == 'high_temp':
            data.append({
                'methane': np.random.randint(20, 70),
                'oxygen': np.random.randint(18, 21),
                'temperature': np.random.randint(45, 60),
                'humidity': np.random.randint(60, 95),
                'status': 'danger'
            })
        else:  # combined dangers
            data.append({
                'methane': np.random.randint(60, 90),
                'oxygen': np.random.randint(16, 19),
                'temperature': np.random.randint(40, 55),
                'humidity': np.random.randint(80, 98),
                'status': 'danger'
            })
    
    return pd.DataFrame(data)

def train_model():
    """Train Random Forest classifier for mine safety prediction"""
    print("Generating training data...")
    df = generate_training_data(n_samples=2000)
    
    # Save dataset
    dataset_path = os.path.join(os.path.dirname(__file__), 'datasets', 'mine_safety_data.csv')
    os.makedirs(os.path.dirname(dataset_path), exist_ok=True)
    df.to_csv(dataset_path, index=False)
    print(f"Dataset saved to {dataset_path}")
    
    # Prepare features and target
    X = df[['methane', 'oxygen', 'temperature', 'humidity']]
    y = df['status']
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    print(f"\nTraining set: {len(X_train)} samples")
    print(f"Test set: {len(X_test)} samples")
    print(f"\nClass distribution:")
    print(y.value_counts())
    
    # Train Random Forest model
    print("\nTraining Random Forest classifier...")
    model = RandomForestClassifier(
        n_estimators=100,
        max_depth=10,
        random_state=42,
        class_weight='balanced'
    )
    
    model.fit(X_train, y_train)
    
    # Evaluate model
    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    
    print(f"\n{'='*50}")
    print(f"Model Accuracy: {accuracy * 100:.2f}%")
    print(f"{'='*50}")
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred))
    
    # Feature importance
    print("\nFeature Importance:")
    for feature, importance in zip(X.columns, model.feature_importances_):
        print(f"  {feature}: {importance:.4f}")
    
    # Save model
    model_path = os.path.join(os.path.dirname(__file__), 'mine_safety_model.pkl')
    with open(model_path, 'wb') as f:
        pickle.dump(model, f)
    
    print(f"\nModel saved to {model_path}")
    return model

def test_predictions(model):
    """Test the model with sample scenarios"""
    print("\n" + "="*50)
    print("Testing Model Predictions")
    print("="*50)
    
    test_scenarios = [
        {
            'name': 'Safe Conditions',
            'data': {'methane': 25, 'oxygen': 20, 'temperature': 25, 'humidity': 60}
        },
        {
            'name': 'Warning - Elevated Methane',
            'data': {'methane': 55, 'oxygen': 19, 'temperature': 32, 'humidity': 75}
        },
        {
            'name': 'Danger - Critical Methane',
            'data': {'methane': 80, 'oxygen': 19, 'temperature': 35, 'humidity': 85}
        },
        {
            'name': 'Danger - Low Oxygen',
            'data': {'methane': 40, 'oxygen': 17, 'temperature': 30, 'humidity': 70}
        },
        {
            'name': 'Danger - High Temperature',
            'data': {'methane': 45, 'oxygen': 19, 'temperature': 48, 'humidity': 88}
        }
    ]
    
    for scenario in test_scenarios:
        data = scenario['data']
        features = np.array([[data['methane'], data['oxygen'], 
                             data['temperature'], data['humidity']]])
        
        prediction = model.predict(features)[0]
        probabilities = model.predict_proba(features)[0]
        confidence = max(probabilities) * 100
        
        print(f"\n{scenario['name']}:")
        print(f"  Input: {data}")
        print(f"  Prediction: {prediction.upper()}")
        print(f"  Confidence: {confidence:.1f}%")

if __name__ == '__main__':
    print("="*50)
    print("Mine Safety ML Model Training")
    print("="*50)
    
    # Train the model
    model = train_model()
    
    # Test predictions
    test_predictions(model)
    
    print("\n" + "="*50)
    print("Training Complete!")
    print("="*50)
