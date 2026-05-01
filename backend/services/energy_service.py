"""
Energy Efficiency Service
Handles energy consumption analytics and optimization
"""

import random
from datetime import datetime, timedelta

class EnergyService:
    def __init__(self):
        self.base_consumption = 1200  # kWh per day
        self.carbon_factor = 0.5  # kg CO2 per kWh
    
    def get_current_metrics(self):
        """Get current energy consumption and efficiency metrics"""
        daily_consumption = random.randint(1100, 1500)
        solar_percentage = random.randint(20, 35)
        wind_percentage = random.randint(10, 20)
        
        # Calculate renewable energy contribution
        renewable_energy = daily_consumption * (solar_percentage + wind_percentage) / 100
        fossil_fuel_energy = daily_consumption - renewable_energy
        
        # Calculate carbon emissions (reduced by renewable energy)
        carbon_emissions = fossil_fuel_energy * self.carbon_factor
        
        # Calculate efficiency score (0-100)
        efficiency_score = min(100, 70 + (solar_percentage + wind_percentage) / 2)
        
        return {
            'daily_consumption': daily_consumption,
            'solar_percentage': solar_percentage,
            'wind_percentage': wind_percentage,
            'renewable_energy_kwh': round(renewable_energy, 2),
            'fossil_fuel_kwh': round(fossil_fuel_energy, 2),
            'carbon_emissions': round(carbon_emissions, 2),
            'efficiency_score': round(efficiency_score, 1),
            'timestamp': datetime.now().isoformat()
        }
    
    def get_consumption_history(self, days=7):
        """Get historical energy consumption data"""
        history = []
        now = datetime.now()
        
        for i in range(days):
            date = now - timedelta(days=days-i-1)
            consumption = random.randint(1000, 1600)
            solar = random.randint(15, 35)
            wind = random.randint(8, 22)
            
            renewable = consumption * (solar + wind) / 100
            carbon = (consumption - renewable) * self.carbon_factor
            
            history.append({
                'date': date.strftime('%Y-%m-%d'),
                'consumption': consumption,
                'solar_percentage': solar,
                'wind_percentage': wind,
                'renewable_kwh': round(renewable, 2),
                'carbon_emissions': round(carbon, 2)
            })
        
        return {'data': history, 'days': days}
    
    def calculate_optimization(self, solar_percentage, wind_percentage):
        """Calculate optimized energy scenario with increased renewables"""
        # Current baseline
        current_consumption = random.randint(1200, 1400)
        current_solar = 25
        current_wind = 15
        current_renewable = current_consumption * (current_solar + current_wind) / 100
        current_carbon = (current_consumption - current_renewable) * self.carbon_factor
        current_cost = current_consumption * 0.12  # $0.12 per kWh
        
        # Optimized scenario
        optimized_renewable = current_consumption * (solar_percentage + wind_percentage) / 100
        optimized_carbon = (current_consumption - optimized_renewable) * self.carbon_factor
        optimized_cost = (current_consumption - optimized_renewable) * 0.12 + optimized_renewable * 0.05
        
        # Calculate savings
        carbon_reduction = current_carbon - optimized_carbon
        cost_savings = current_cost - optimized_cost
        carbon_reduction_pct = (carbon_reduction / current_carbon) * 100 if current_carbon > 0 else 0
        
        return {
            'current': {
                'consumption': current_consumption,
                'renewable_percentage': current_solar + current_wind,
                'carbon_emissions': round(current_carbon, 2),
                'monthly_cost': round(current_cost * 30, 2)
            },
            'optimized': {
                'consumption': current_consumption,
                'renewable_percentage': solar_percentage + wind_percentage,
                'carbon_emissions': round(optimized_carbon, 2),
                'monthly_cost': round(optimized_cost * 30, 2)
            },
            'savings': {
                'carbon_reduction_kg': round(carbon_reduction, 2),
                'carbon_reduction_percentage': round(carbon_reduction_pct, 1),
                'monthly_cost_savings': round((cost_savings * 30), 2),
                'annual_cost_savings': round((cost_savings * 365), 2)
            }
        }
    
    def generate_recommendations(self):
        """Generate AI-based energy optimization recommendations"""
        recommendations = []
        
        # Analyze current usage pattern
        current_metrics = self.get_current_metrics()
        
        if current_metrics['solar_percentage'] < 30:
            recommendations.append({
                'priority': 'high',
                'category': 'Solar Energy',
                'recommendation': 'Increase solar panel capacity by 15%',
                'potential_savings': '$12,000 annually',
                'carbon_reduction': '25 tons CO2/year'
            })
        
        if current_metrics['wind_percentage'] < 20:
            recommendations.append({
                'priority': 'medium',
                'category': 'Wind Energy',
                'recommendation': 'Install additional wind turbines',
                'potential_savings': '$8,000 annually',
                'carbon_reduction': '18 tons CO2/year'
            })
        
        recommendations.append({
            'priority': 'medium',
            'category': 'Energy Efficiency',
            'recommendation': 'Optimize machinery operation schedules to off-peak hours',
            'potential_savings': '$5,000 annually',
            'carbon_reduction': '10 tons CO2/year'
        })
        
        recommendations.append({
            'priority': 'low',
            'category': 'Smart Systems',
            'recommendation': 'Implement AI-based predictive maintenance to reduce energy waste',
            'potential_savings': '$3,500 annually',
            'carbon_reduction': '7 tons CO2/year'
        })
        
        if current_metrics['efficiency_score'] < 75:
            recommendations.append({
                'priority': 'high',
                'category': 'Overall Efficiency',
                'recommendation': 'Conduct comprehensive energy audit and upgrade aging equipment',
                'potential_savings': '$15,000 annually',
                'carbon_reduction': '32 tons CO2/year'
            })
        
        return {
            'recommendations': recommendations,
            'total_potential_savings': sum([12000, 8000, 5000, 3500]),
            'total_carbon_reduction': sum([25, 18, 10, 7]),
            'timestamp': datetime.now().isoformat()
        }
