"""
Machine Learning Service
Handles safety predictions using trained ML models
"""

import os
import pickle
import numpy as np

class MLService:
    def __init__(self):
        self.model = None
        self.model_path = os.path.join(os.path.dirname(__file__), '..', '..', 'ml', 'mine_safety_model.pkl')
        self._load_model()
    
    def _load_model(self):
        """Load the trained ML model if it exists"""
        try:
            if os.path.exists(self.model_path):
                with open(self.model_path, 'rb') as f:
                    self.model = pickle.load(f)
                print("ML model loaded successfully")
            else:
                print("ML model not found. Using rule-based predictions.")
        except Exception as e:
            print(f"Error loading model: {e}")
            self.model = None
    
    def predict_safety(self, sensor_data):
        """
        Predict safety risk level based on sensor data
        Uses ML model if available, otherwise falls back to rule-based system
        """
        methane = sensor_data.get('methane', 0)
        oxygen = sensor_data.get('oxygen', 21)
        temperature = sensor_data.get('temperature', 25)
        humidity = sensor_data.get('humidity', 50)
        
        if self.model:
            # Use ML model for prediction
            features = np.array([[methane, oxygen, temperature, humidity]])
            try:
                prediction = self.model.predict(features)[0]
                confidence = max(self.model.predict_proba(features)[0])
                
                return {
                    'risk_level': prediction,
                    'confidence': round(confidence * 100, 2),
                    'recommendations': self._get_recommendations(prediction, sensor_data)
                }
            except:
                pass
        
        # Fallback to rule-based prediction
        risk_level = self._rule_based_prediction(methane, oxygen, temperature, humidity)
        
        return {
            'risk_level': risk_level,
            'confidence': 85.0,
            'recommendations': self._get_recommendations(risk_level, sensor_data)
        }
    
    def _rule_based_prediction(self, methane, oxygen, temperature, humidity):
        """Rule-based safety classification"""
        danger_score = 0
        
        # Methane scoring
        if methane > 70:
            danger_score += 3
        elif methane > 50:
            danger_score += 2
        elif methane > 30:
            danger_score += 1
        
        # Oxygen scoring
        if oxygen < 18:
            danger_score += 3
        elif oxygen < 19:
            danger_score += 2
        
        # Temperature scoring
        if temperature > 45:
            danger_score += 3
        elif temperature > 35:
            danger_score += 2
        
        # Humidity scoring
        if humidity > 90:
            danger_score += 2
        elif humidity > 80:
            danger_score += 1
        
        # Classify based on total score
        if danger_score >= 5:
            return 'danger'
        elif danger_score >= 2:
            return 'warning'
        else:
            return 'safe'
    
    def _get_recommendations(self, risk_level, sensor_data):
        """Generate safety recommendations based on risk level"""
        recommendations = []
        
        if risk_level == 'danger':
            recommendations.append('IMMEDIATE EVACUATION REQUIRED')
            if sensor_data.get('methane', 0) > 70:
                recommendations.append('Critical methane levels - activate emergency ventilation')
            if sensor_data.get('oxygen', 21) < 18:
                recommendations.append('Oxygen supply compromised - restore immediately')
            if sensor_data.get('temperature', 25) > 45:
                recommendations.append('Extreme heat detected - activate cooling systems')
        
        elif risk_level == 'warning':
            recommendations.append('Increase monitoring frequency')
            if sensor_data.get('methane', 0) > 50:
                recommendations.append('Elevated methane - improve ventilation')
            if sensor_data.get('oxygen', 21) < 19:
                recommendations.append('Monitor oxygen levels closely')
            recommendations.append('Prepare evacuation protocols')
        
        else:
            recommendations.append('Conditions normal - continue standard operations')
            recommendations.append('Maintain regular safety checks')
        
        return recommendations
