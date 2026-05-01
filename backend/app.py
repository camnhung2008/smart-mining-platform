"""
Smart Mining Sustainability Platform - Backend API
Main Flask application entry point
"""

from flask import Flask
from flask_cors import CORS
from routes.sensors import sensors_bp
from routes.environment import environment_bp
from routes.energy import energy_bp

app = Flask(__name__)
CORS(app)

# Register blueprints
app.register_blueprint(sensors_bp, url_prefix='/api')
app.register_blueprint(environment_bp, url_prefix='/api')
app.register_blueprint(energy_bp, url_prefix='/api')

@app.route('/')
def home():
    return {
        'message': 'Smart Mining Sustainability Platform API',
        'version': '1.0.0',
        'modules': [
            'Mine Safety Monitoring',
            'Environmental Monitoring',
            'Energy Efficiency Analytics'
        ]
    }

@app.route('/api/health')
def health_check():
    return {'status': 'healthy', 'service': 'mining-platform-api'}

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
