"""
Mine Safety Monitoring API Routes
Handles sensor data and safety predictions
"""

from flask import Blueprint, request, jsonify
from services.sensor_service import SensorService
from services.ml_service import MLService

sensors_bp = Blueprint('sensors', __name__)
sensor_service = SensorService()
ml_service = MLService()

@sensors_bp.route('/sensors', methods=['GET'])
def get_sensors():
    """
    Get current simulated sensor readings
    Returns real-time mining safety sensor data
    """
    sensor_data = sensor_service.generate_sensor_data()
    return jsonify(sensor_data)

@sensors_bp.route('/sensors/history', methods=['GET'])
def get_sensor_history():
    """
    Get historical sensor data for trend analysis
    """
    hours = request.args.get('hours', default=24, type=int)
    history = sensor_service.generate_historical_data(hours)
    return jsonify(history)

@sensors_bp.route('/predict', methods=['POST'])
def predict_safety():
    """
    Predict mine safety risk level using ML model
    Expected input: {methane, oxygen, temperature, humidity}
    """
    try:
        data = request.get_json()
        
        # Validate input
        required_fields = ['methane', 'oxygen', 'temperature', 'humidity']
        if not all(field in data for field in required_fields):
            return jsonify({
                'error': 'Missing required fields',
                'required': required_fields
            }), 400
        
        # Make prediction
        prediction = ml_service.predict_safety(data)
        
        return jsonify({
            'prediction': prediction['risk_level'],
            'confidence': prediction['confidence'],
            'recommendations': prediction['recommendations']
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@sensors_bp.route('/alerts', methods=['GET'])
def get_alerts():
    """
    Get active safety alerts
    """
    alerts = sensor_service.get_active_alerts()
    return jsonify(alerts)
