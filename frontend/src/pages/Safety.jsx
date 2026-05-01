import { useState, useEffect } from "react";
import {
  AlertTriangle,
  Activity,
  Wind,
  Thermometer,
  Droplets,
  Radio,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  getSensors,
  getSensorHistory,
  predictSafety,
  getAlerts,
} from "../services/api";

const Safety = () => {
  const [sensorData, setSensorData] = useState(null);
  const [history, setHistory] = useState([]);
  const [prediction, setPrediction] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000); // Update every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const [sensorsRes, historyRes, alertsRes] = await Promise.all([
        getSensors(),
        getSensorHistory(24),
        getAlerts(),
      ]);

      setSensorData(sensorsRes.data);
      setHistory(historyRes.data.data);
      setAlerts(alertsRes.data.alerts);

      // Get prediction
      if (sensorsRes.data) {
        const predRes = await predictSafety({
          methane: sensorsRes.data.methane,
          oxygen: sensorsRes.data.oxygen,
          temperature: sensorsRes.data.temperature,
          humidity: sensorsRes.data.humidity,
        });
        setPrediction(predRes.data);
      }

      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "safe":
        return "green";
      case "warning":
        return "yellow";
      case "danger":
        return "red";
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">
            Mine Safety Monitoring
          </h1>
          <p className="text-gray-400 mt-1">
            AI-powered real-time safety analytics
          </p>
        </div>
        <div
          className={`px-4 py-2 rounded-lg border-2 status-${sensorData?.status}`}
        >
          <span className="font-semibold uppercase">{sensorData?.status}</span>
        </div>
      </div>

      {/* Alerts */}
      {alerts.length > 0 && (
        <div className="bg-red-500/20 border-2 border-red-500 rounded-lg p-4">
          <div className="flex items-center mb-2">
            <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
            <h3 className="font-semibold text-red-400">
              Active Alerts ({alerts.length})
            </h3>
          </div>
          <div className="space-y-2">
            {alerts.map((alert, idx) => (
              <div key={idx} className="bg-dark-800/50 rounded p-3">
                <p className="font-semibold text-white">
                  {alert.sensor}: {alert.message}
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  Action: {alert.action}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AI Prediction */}
      {prediction && (
        <div className="card bg-gradient-to-br from-primary-600/10 to-primary-900/10 border border-primary-500/30">
          <h3 className="text-lg font-semibold text-white mb-3">
            AI Safety Prediction
          </h3>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-400">Risk Level</p>
              <p
                className={`text-2xl font-bold text-${getStatusColor(prediction.risk_level)}-400 uppercase`}
              >
                {prediction.risk_level}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Confidence</p>
              <p className="text-2xl font-bold text-white">
                {prediction.confidence}%
              </p>
            </div>
          </div>
          <div className="border-t border-dark-700 pt-3">
            <p className="text-sm text-gray-400 mb-2">Recommendations:</p>
            <ul className="space-y-1">
              {prediction.recommendations.map((rec, idx) => (
                <li key={idx} className="text-sm text-gray-300">
                  • {rec}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Sensor Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <Wind className="h-5 w-5 text-orange-500" />
            <span className="text-sm text-gray-400">Methane</span>
          </div>
          <p className="text-2xl font-bold text-white">
            {sensorData?.methane}%
          </p>
          <p className="text-xs text-gray-500 mt-1">CH₄ Level</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <Activity className="h-5 w-5 text-blue-500" />
            <span className="text-sm text-gray-400">Oxygen</span>
          </div>
          <p className="text-2xl font-bold text-white">{sensorData?.oxygen}%</p>
          <p className="text-xs text-gray-500 mt-1">O₂ Level</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <Thermometer className="h-5 w-5 text-red-500" />
            <span className="text-sm text-gray-400">Temp</span>
          </div>
          <p className="text-2xl font-bold text-white">
            {sensorData?.temperature}°C
          </p>
          <p className="text-xs text-gray-500 mt-1">Temperature</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <Droplets className="h-5 w-5 text-cyan-500" />
            <span className="text-sm text-gray-400">Humidity</span>
          </div>
          <p className="text-2xl font-bold text-white">
            {sensorData?.humidity}%
          </p>
          <p className="text-xs text-gray-500 mt-1">Moisture</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <Radio className="h-5 w-5 text-purple-500" />
            <span className="text-sm text-gray-400">Vibration</span>
          </div>
          <p className="text-2xl font-bold text-white uppercase">
            {sensorData?.vibration}
          </p>
          <p className="text-xs text-gray-500 mt-1">Seismic</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <AlertTriangle className="h-5 w-5 text-gray-500" />
            <span className="text-sm text-gray-400">Smoke</span>
          </div>
          <p className="text-2xl font-bold text-white">{sensorData?.smoke}%</p>
          <p className="text-xs text-gray-500 mt-1">Particles</p>
        </div>
      </div>

      {/* Historical Trends */}
      <div className="card">
        <h3 className="text-lg font-semibold text-white mb-4">
          24-Hour Sensor Trends
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={history}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis
              dataKey="timestamp"
              stroke="#64748b"
              tickFormatter={(value) => new Date(value).getHours() + ":00"}
            />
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
              dataKey="methane"
              stroke="#f97316"
              name="Methane %"
            />
            <Line
              type="monotone"
              dataKey="oxygen"
              stroke="#3b82f6"
              name="Oxygen %"
            />
            <Line
              type="monotone"
              dataKey="temperature"
              stroke="#ef4444"
              name="Temperature °C"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Safety;
