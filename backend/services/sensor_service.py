"""
Sensor Data Simulation Service
Generates realistic mining sensor data
"""

import random
import time
from datetime import datetime, timedelta

class SensorService:
    def __init__(self):
        self.alert_thresholds = {
            'methane': {'warning': 50, 'danger': 70},
            'oxygen': {'warning': 19, 'danger': 18},
            'temperature': {'warning': 35, 'danger': 45},
            'humidity': {'warning': 80, 'danger': 90}
        }
    
    def generate_sensor_data(self):
        """Generate simulated real-time sensor readings"""
        # Base values with some randomness
        methane = random.randint(10, 85)
        oxygen = random.randint(16, 21)
        temperature = random.randint(20, 50)
        humidity = random.randint(40, 95)
        smoke = random.randint(0, 100)
        
        # Vibration levels
        vibration_levels = ['low', 'medium', 'high']
        vibration = random.choice(vibration_levels)
        
        # Determine overall status
        status = self._determine_status(methane, oxygen, temperature, humidity)
        
        return {
            'methane': methane,
            'oxygen': oxygen,
            'temperature': temperature,
            'humidity': humidity,
            'vibration': vibration,
            'smoke': smoke,
            'status': status,
            'timestamp': datetime.now().isoformat()
        }
    
    def _determine_status(self, methane, oxygen, temperature, humidity):
        """Determine safety status based on sensor readings"""
        # Check for danger conditions
        if (methane >= self.alert_thresholds['methane']['danger'] or
            oxygen <= self.alert_thresholds['oxygen']['danger'] or
            temperature >= self.alert_thresholds['temperature']['danger'] or
            humidity >= self.alert_thresholds['humidity']['danger']):
            return 'danger'
        
        # Check for warning conditions
        if (methane >= self.alert_thresholds['methane']['warning'] or
            oxygen <= self.alert_thresholds['oxygen']['warning'] or
            temperature >= self.alert_thresholds['temperature']['warning'] or
            humidity >= self.alert_thresholds['humidity']['warning']):
            return 'warning'
        
        return 'safe'
    
    def generate_historical_data(self, hours=24):
        """Generate historical sensor data for trend analysis"""
        history = []
        now = datetime.now()
        
        for i in range(hours):
            timestamp = now - timedelta(hours=hours-i)
            data = {
                'timestamp': timestamp.isoformat(),
                'methane': random.randint(10, 70),
                'oxygen': random.randint(18, 21),
                'temperature': random.randint(22, 42),
                'humidity': random.randint(50, 85),
                'smoke': random.randint(0, 60)
            }
            history.append(data)
        
        return {'data': history, 'count': len(history)}
    
    def get_active_alerts(self):
        """Get list of active safety alerts"""
        current_data = self.generate_sensor_data()
        alerts = []
        
        if current_data['methane'] >= self.alert_thresholds['methane']['danger']:
            alerts.append({
                'type': 'danger',
                'sensor': 'Methane',
                'message': f'Critical methane levels detected: {current_data["methane"]}%',
                'action': 'Evacuate area immediately'
            })
        elif current_data['methane'] >= self.alert_thresholds['methane']['warning']:
            alerts.append({
                'type': 'warning',
                'sensor': 'Methane',
                'message': f'Elevated methane levels: {current_data["methane"]}%',
                'action': 'Increase ventilation'
            })
        
        if current_data['oxygen'] <= self.alert_thresholds['oxygen']['danger']:
            alerts.append({
                'type': 'danger',
                'sensor': 'Oxygen',
                'message': f'Critically low oxygen: {current_data["oxygen"]}%',
                'action': 'Evacuate and restore oxygen supply'
            })
        
        if current_data['temperature'] >= self.alert_thresholds['temperature']['danger']:
            alerts.append({
                'type': 'danger',
                'sensor': 'Temperature',
                'message': f'Extreme temperature: {current_data["temperature"]}°C',
                'action': 'Activate cooling systems'
            })
        
        return {'alerts': alerts, 'count': len(alerts), 'timestamp': datetime.now().isoformat()}
