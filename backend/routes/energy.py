"""
Energy Efficiency Analytics API Routes
Handles energy consumption and optimization recommendations
"""

from flask import Blueprint, request, jsonify
from services.energy_service import EnergyService

energy_bp = Blueprint('energy', __name__)
energy_service = EnergyService()

@energy_bp.route('/energy', methods=['GET'])
def get_energy_metrics():
    """
    Get current energy consumption and efficiency metrics
    """
    metrics = energy_service.get_current_metrics()
    return jsonify(metrics)

@energy_bp.route('/energy/consumption', methods=['GET'])
def get_consumption_history():
    """
    Get historical energy consumption data
    """
    days = request.args.get('days', default=7, type=int)
    history = energy_service.get_consumption_history(days)
    return jsonify(history)

@energy_bp.route('/energy/optimize', methods=['POST'])
def optimize_energy():
    """
    Calculate optimized energy mix with renewable sources
    Input: {solar_percentage, wind_percentage}
    """
    try:
        data = request.get_json()
        solar = data.get('solar_percentage', 0)
        wind = data.get('wind_percentage', 0)
        
        optimization = energy_service.calculate_optimization(solar, wind)
        return jsonify(optimization)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@energy_bp.route('/energy/recommendations', methods=['GET'])
def get_recommendations():
    """
    Get AI-generated energy optimization recommendations
    """
    recommendations = energy_service.generate_recommendations()
    return jsonify(recommendations)
