import { useState, useEffect } from "react";
import {
  Zap,
  TrendingUp,
  DollarSign,
  Leaf as LeafIcon,
  Lightbulb,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  getEnergyMetrics,
  getConsumptionHistory,
  optimizeEnergy,
  getEnergyRecommendations,
} from "../services/api";

const Energy = () => {
  const [metrics, setMetrics] = useState(null);
  const [history, setHistory] = useState([]);
  const [optimization, setOptimization] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(true);
  const [solarInput, setSolarInput] = useState(35);
  const [windInput, setWindInput] = useState(25);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [metricsRes, historyRes, recsRes] = await Promise.all([
        getEnergyMetrics(),
        getConsumptionHistory(7),
        getEnergyRecommendations(),
      ]);

      setMetrics(metricsRes.data);
      setHistory(historyRes.data.data);
      setRecommendations(recsRes.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  const handleOptimize = async () => {
    try {
      const res = await optimizeEnergy({
        solar_percentage: solarInput,
        wind_percentage: windInput,
      });
      setOptimization(res.data);
    } catch (error) {
      console.error("Error optimizing:", error);
    }
  };

  const getEfficiencyColor = (score) => {
    if (score >= 80) return "#22c55e";
    if (score >= 60) return "#eab308";
    return "#ef4444";
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "red";
      case "medium":
        return "yellow";
      case "low":
        return "green";
      default:
        return "gray";
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  const energyMixData = metrics
    ? [
        { name: "Solar", value: metrics.solar_percentage, color: "#eab308" },
        { name: "Wind", value: metrics.wind_percentage, color: "#06b6d4" },
        {
          name: "Fossil Fuel",
          value: 100 - metrics.solar_percentage - metrics.wind_percentage,
          color: "#64748b",
        },
      ]
    : [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">
          Energy Efficiency Analytics
        </h1>
        <p className="text-gray-400 mt-1">
          Optimize energy consumption and renewable integration
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <Zap className="h-5 w-5 text-yellow-500" />
            <span className="text-sm text-gray-400">Daily Use</span>
          </div>
          <p className="text-2xl font-bold text-white">
            {metrics?.daily_consumption}
          </p>
          <p className="text-xs text-gray-500 mt-1">kWh per day</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="h-5 w-5 text-green-500" />
            <span className="text-sm text-gray-400">Efficiency</span>
          </div>
          <p className="text-2xl font-bold text-white">
            {metrics?.efficiency_score}%
          </p>
          <p className="text-xs text-gray-500 mt-1">Overall Score</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <LeafIcon className="h-5 w-5 text-green-500" />
            <span className="text-sm text-gray-400">Renewable</span>
          </div>
          <p className="text-2xl font-bold text-white">
            {metrics?.solar_percentage + metrics?.wind_percentage}%
          </p>
          <p className="text-xs text-gray-500 mt-1">Clean Energy</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <LeafIcon className="h-5 w-5 text-orange-500" />
            <span className="text-sm text-gray-400">Emissions</span>
          </div>
          <p className="text-2xl font-bold text-white">
            {metrics?.carbon_emissions}
          </p>
          <p className="text-xs text-gray-500 mt-1">kg CO₂/day</p>
        </div>
      </div>

      {/* Energy Mix */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-white mb-4">
            Current Energy Mix
          </h3>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={energyMixData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {energyMixData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="bg-dark-700 rounded p-3">
              <p className="text-sm text-gray-400">Renewable Energy</p>
              <p className="text-xl font-bold text-green-400">
                {metrics?.renewable_energy_kwh} kWh
              </p>
            </div>
            <div className="bg-dark-700 rounded p-3">
              <p className="text-sm text-gray-400">Fossil Fuel</p>
              <p className="text-xl font-bold text-gray-400">
                {metrics?.fossil_fuel_kwh} kWh
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-white mb-4">
            Efficiency Score
          </h3>
          <div className="flex items-center justify-center h-48">
            <div className="relative">
              <svg className="transform -rotate-90 w-40 h-40">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="#334155"
                  strokeWidth="12"
                  fill="transparent"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke={getEfficiencyColor(metrics?.efficiency_score)}
                  strokeWidth="12"
                  fill="transparent"
                  strokeDasharray={`${2 * Math.PI * 70}`}
                  strokeDashoffset={`${2 * Math.PI * 70 * (1 - metrics?.efficiency_score / 100)}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl font-bold text-white">
                  {metrics?.efficiency_score}%
                </span>
              </div>
            </div>
          </div>
          <p className="text-center text-gray-400 text-sm mt-4">
            {metrics?.efficiency_score >= 80
              ? "Excellent efficiency!"
              : metrics?.efficiency_score >= 60
                ? "Good, room for improvement"
                : "Optimization recommended"}
          </p>
        </div>
      </div>

      {/* Consumption History */}
      <div className="card">
        <h3 className="text-lg font-semibold text-white mb-4">
          7-Day Energy Consumption
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={history}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="date" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1e293b",
                border: "1px solid #334155",
              }}
              labelStyle={{ color: "#e2e8f0" }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="consumption"
              stroke="#eab308"
              name="Total (kWh)"
              strokeWidth={2}
            />
            <Line
              type="monotone"
              dataKey="renewable_kwh"
              stroke="#22c55e"
              name="Renewable (kWh)"
              strokeWidth={2}
            />
            <Line
              type="monotone"
              dataKey="carbon_emissions"
              stroke="#ef4444"
              name="CO₂ (kg)"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Optimization Tool */}
      <div className="card bg-gradient-to-br from-primary-600/10 to-primary-900/10 border border-primary-500/30">
        <h3 className="text-lg font-semibold text-white mb-4">
          Energy Optimization Calculator
        </h3>
        <p className="text-gray-400 text-sm mb-4">
          Adjust renewable energy percentages to see potential savings
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Solar Energy: {solarInput}%
            </label>
            <input
              type="range"
              min="0"
              max="50"
              value={solarInput}
              onChange={(e) => setSolarInput(parseInt(e.target.value))}
              className="w-full h-2 bg-dark-700 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Wind Energy: {windInput}%
            </label>
            <input
              type="range"
              min="0"
              max="50"
              value={windInput}
              onChange={(e) => setWindInput(parseInt(e.target.value))}
              className="w-full h-2 bg-dark-700 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>

        <button onClick={handleOptimize} className="btn-primary w-full mb-4">
          Calculate Optimization
        </button>

        {optimization && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="bg-dark-700 rounded-lg p-4">
              <p className="text-sm text-gray-400 mb-1">Carbon Reduction</p>
              <p className="text-2xl font-bold text-green-400">
                {optimization.savings.carbon_reduction_kg} kg
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {optimization.savings.carbon_reduction_percentage}% decrease
              </p>
            </div>

            <div className="bg-dark-700 rounded-lg p-4">
              <p className="text-sm text-gray-400 mb-1">Monthly Savings</p>
              <p className="text-2xl font-bold text-green-400">
                ${optimization.savings.monthly_cost_savings}
              </p>
              <p className="text-xs text-gray-500 mt-1">Cost reduction</p>
            </div>

            <div className="bg-dark-700 rounded-lg p-4">
              <p className="text-sm text-gray-400 mb-1">Annual Savings</p>
              <p className="text-2xl font-bold text-green-400">
                ${optimization.savings.annual_cost_savings}
              </p>
              <p className="text-xs text-gray-500 mt-1">Projected yearly</p>
            </div>
          </div>
        )}
      </div>

      {/* AI Recommendations */}
      {recommendations && (
        <div className="card">
          <div className="flex items-center mb-4">
            <Lightbulb className="h-6 w-6 text-yellow-500 mr-2" />
            <h3 className="text-lg font-semibold text-white">
              AI Optimization Recommendations
            </h3>
          </div>

          <div className="space-y-3">
            {recommendations.recommendations.map((rec, idx) => (
              <div
                key={idx}
                className={`border-l-4 border-${getPriorityColor(rec.priority)}-500 bg-dark-700 rounded-r-lg p-4`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <span
                      className={`text-xs font-semibold text-${getPriorityColor(rec.priority)}-400 uppercase`}
                    >
                      {rec.priority} Priority
                    </span>
                    <h4 className="font-semibold text-white mt-1">
                      {rec.category}
                    </h4>
                  </div>
                </div>
                <p className="text-gray-300 text-sm mb-3">
                  {rec.recommendation}
                </p>
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center">
                    <DollarSign className="h-4 w-4 text-green-500 mr-1" />
                    <span className="text-gray-400">
                      {rec.potential_savings}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <LeafIcon className="h-4 w-4 text-green-500 mr-1" />
                    <span className="text-gray-400">
                      {rec.carbon_reduction}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-dark-700">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-sm text-gray-400">Total Potential Savings</p>
                <p className="text-2xl font-bold text-green-400">
                  ${recommendations.total_potential_savings.toLocaleString()}
                  /year
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Total Carbon Reduction</p>
                <p className="text-2xl font-bold text-green-400">
                  {recommendations.total_carbon_reduction} tons CO₂/year
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Energy;
