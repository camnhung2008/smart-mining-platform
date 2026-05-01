"""
Environmental Monitoring Service
Simulates vegetation analysis and land change monitoring
"""

import random
from datetime import datetime

class EnvironmentService:
    def __init__(self):
        # Simulated environmental zones
        self.zones = self._initialize_zones()
    
    def _initialize_zones(self):
        """Initialize environmental monitoring zones"""
        return {
            'mining_area': {
                'name': 'Active Mining Zone',
                'coordinates': [[-23.5505, 46.6333], [-23.5605, 46.6433], [-23.5705, 46.6333]],
                'area_km2': 12.5,
                'status': 'active'
            },
            'vegetation_zone_1': {
                'name': 'Northern Forest',
                'coordinates': [[-23.5305, 46.6233], [-23.5405, 46.6333], [-23.5505, 46.6233]],
                'area_km2': 8.3,
                'health': 'healthy'
            },
            'vegetation_zone_2': {
                'name': 'Southern Grassland',
                'coordinates': [[-23.5805, 46.6433], [-23.5905, 46.6533], [-23.6005, 46.6433]],
                'area_km2': 6.7,
                'health': 'moderate'
            },
            'degraded_zone': {
                'name': 'Recovery Area',
                'coordinates': [[-23.5655, 46.6383], [-23.5755, 46.6483], [-23.5855, 46.6383]],
                'area_km2': 4.2,
                'health': 'degraded'
            }
        }
    
    def get_current_metrics(self):
        """Get current environmental health metrics"""
        # Simulate NDVI-based vegetation health (0-100)
        vegetation_health = random.randint(60, 85)
        
        # Land degradation percentage
        land_degradation = random.randint(10, 25)
        
        # Risk level determination
        if vegetation_health < 50 or land_degradation > 30:
            risk_level = 'high'
        elif vegetation_health < 70 or land_degradation > 20:
            risk_level = 'moderate'
        else:
            risk_level = 'low'
        
        return {
            'vegetation_health': vegetation_health,
            'land_degradation': land_degradation,
            'risk_level': risk_level,
            'total_monitored_area_km2': sum(zone.get('area_km2', 0) for zone in self.zones.values()),
            'timestamp': datetime.now().isoformat()
        }
    
    def analyze_vegetation(self):
        """Analyze vegetation health using simulated NDVI"""
        # Simulate NDVI values for different zones
        vegetation_analysis = {
            'healthy_vegetation': {
                'percentage': random.randint(55, 70),
                'area_km2': random.uniform(18, 24),
                'ndvi_range': '0.6 - 0.9',
                'status': 'Healthy'
            },
            'moderate_vegetation': {
                'percentage': random.randint(20, 30),
                'area_km2': random.uniform(6, 10),
                'ndvi_range': '0.3 - 0.6',
                'status': 'Moderate'
            },
            'sparse_vegetation': {
                'percentage': random.randint(10, 20),
                'area_km2': random.uniform(3, 6),
                'ndvi_range': '0.0 - 0.3',
                'status': 'Degraded'
            },
            'overall_health_score': random.randint(65, 80)
        }
        
        return vegetation_analysis
    
    def get_land_change_data(self):
        """Get land change comparison (before/after mining)"""
        return {
            'before_mining': {
                'year': 2020,
                'vegetation_cover': 85,
                'forest_area_km2': 28.5,
                'grassland_area_km2': 12.3,
                'barren_land_km2': 2.1
            },
            'after_mining': {
                'year': 2026,
                'vegetation_cover': 68,
                'forest_area_km2': 22.1,
                'grassland_area_km2': 9.7,
                'barren_land_km2': 6.8
            },
            'changes': {
                'vegetation_loss_percentage': 20,
                'forest_loss_km2': 6.4,
                'grassland_loss_km2': 2.6,
                'new_barren_land_km2': 4.7
            },
            'impact_assessment': 'Moderate environmental impact detected. Restoration efforts recommended.'
        }
    
    def get_environmental_zones(self):
        """Get all environmental zones for map visualization"""
        return {
            'zones': self.zones,
            'center': [-23.5755, 46.6383],
            'zoom_level': 12
        }
