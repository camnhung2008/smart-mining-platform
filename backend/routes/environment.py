"""
Environmental Monitoring API Routes
Handles vegetation analysis and land change monitoring
"""

from flask import Blueprint, request, jsonify
from services.environment_service import EnvironmentService

environment_bp = Blueprint('environment', __name__)
env_service = EnvironmentService()

@environment_bp.route('/environment', methods=['GET'])
def get_environment_metrics():
    """
    Get current environmental health metrics
    Returns vegetation health, land degradation, and risk levels
    """
    metrics = env_service.get_current_metrics()
    return jsonify(metrics)

@environment_bp.route('/environment/vegetation', methods=['GET'])
def get_vegetation_analysis():
    """
    Get detailed vegetation health analysis (NDVI simulation)
    """
    analysis = env_service.analyze_vegetation()
    return jsonify(analysis)

@environment_bp.route('/environment/land-change', methods=['GET'])
def get_land_change():
    """
    Get land change comparison data (before/after mining)
    """
    land_change = env_service.get_land_change_data()
    return jsonify(land_change)

@environment_bp.route('/environment/zones', methods=['GET'])
def get_environmental_zones():
    """
    Get geographical zones for map visualization
    Returns coordinates for mining areas, vegetation regions, etc.
    """
    zones = env_service.get_environmental_zones()
    return jsonify(zones)
