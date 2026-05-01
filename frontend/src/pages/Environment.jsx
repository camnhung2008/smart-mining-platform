import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Polygon, Popup, useMap } from "react-leaflet";
import { Leaf, TrendingDown, AlertCircle, BarChart3 } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import {
  getEnvironmentMetrics,
  getVegetationAnalysis,
  getLandChange,
  getEnvironmentalZones,
} from "../services/api";

const Environment = () => {
  const [metrics, setMetrics] = useState(null);
  const [vegetation, setVegetation] = useState(null);
  const [landChange, setLandChange] = useState(null);
  const [zones, setZones] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [metricsRes, vegRes, landRes, zonesRes] = await Promise.all([
        getEnvironmentMetrics(),
        getVegetationAnalysis(),
        getLandChange(),
        getEnvironmentalZones(),
      ]);

      setMetrics(metricsRes.data);
      setVegetation(vegRes.data);
      setLandChange(landRes.data);
      setZones(zonesRes.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  const getRiskColor = (level) => {
    switch (level) {
      case "low":
        return "green";
      case "moderate":
        return "yellow";
      case "high":
        return "red";
      default:
        return "gray";
    }
  };

  const getHealthColor = (health) => {
    if (health >= 70) return "#22c55e";
    if (health >= 50) return "#eab308";
    return "#ef4444";
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  const comparisonData = landChange
    ? [
        {
          category: "Vegetation Cover",
          before: landChange.before_mining.vegetation_cover,
          after: landChange.after_mining.vegetation_cover,
        },
        {
          category: "Forest Area (km²)",
          before: landChange.before_mining.forest_area_km2,
          after: landChange.after_mining.forest_area_km2,
        },
        {
          category: "Grassland (km²)",
          before: landChange.before_mining.grassland_area_km2,
          after: landChange.after_mining.grassland_area_km2,
        },
      ]
    : [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">
            Environmental Monitoring
          </h1>
          <p className="text-gray-400 mt-1">
            Vegetation analysis and land change tracking
          </p>
        </div>
        <div
          className={`px-4 py-2 rounded-lg border-2 status-${metrics?.risk_level === "low" ? "safe" : metrics?.risk_level === "moderate" ? "warning" : "danger"}`}
        >
          <span className="font-semibold uppercase">
            Risk: {metrics?.risk_level}
          </span>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <Leaf className="h-6 w-6 text-green-500" />
            <span className="text-sm text-gray-400">Overall Health</span>
          </div>
          <p className="text-3xl font-bold text-white">
            {metrics?.vegetation_health}%
          </p>
          <p className="text-xs text-gray-500 mt-1">Vegetation Health Score</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <TrendingDown className="h-6 w-6 text-orange-500" />
            <span className="text-sm text-gray-400">Degradation</span>
          </div>
          <p className="text-3xl font-bold text-white">
            {metrics?.land_degradation}%
          </p>
          <p className="text-xs text-gray-500 mt-1">Land Degradation Rate</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <BarChart3 className="h-6 w-6 text-blue-500" />
            <span className="text-sm text-gray-400">Monitored</span>
          </div>
          <p className="text-3xl font-bold text-white">
            {metrics?.total_monitored_area_km2}
          </p>
          <p className="text-xs text-gray-500 mt-1">Total Area (km²)</p>
        </div>
      </div>

      {/* NDVI Vegetation Analysis */}
      {vegetation && (
        <div className="card">
          <h3 className="text-lg font-semibold text-white mb-4">
            NDVI Vegetation Analysis
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="bg-dark-700 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">
                  Healthy Vegetation
                </span>
                <div className="w-4 h-4 bg-green-500 rounded"></div>
              </div>
              <p className="text-2xl font-bold text-white">
                {vegetation.healthy_vegetation.percentage}%
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {vegetation.healthy_vegetation.area_km2.toFixed(1)} km² - NDVI{" "}
                {vegetation.healthy_vegetation.ndvi_range}
              </p>
            </div>

            <div className="bg-dark-700 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">
                  Moderate Vegetation
                </span>
                <div className="w-4 h-4 bg-yellow-500 rounded"></div>
              </div>
              <p className="text-2xl font-bold text-white">
                {vegetation.moderate_vegetation.percentage}%
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {vegetation.moderate_vegetation.area_km2.toFixed(1)} km² - NDVI{" "}
                {vegetation.moderate_vegetation.ndvi_range}
              </p>
            </div>

            <div className="bg-dark-700 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Sparse/Degraded</span>
                <div className="w-4 h-4 bg-red-500 rounded"></div>
              </div>
              <p className="text-2xl font-bold text-white">
                {vegetation.sparse_vegetation.percentage}%
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {vegetation.sparse_vegetation.area_km2.toFixed(1)} km² - NDVI{" "}
                {vegetation.sparse_vegetation.ndvi_range}
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-500/20 to-green-900/20 border border-green-500/30 rounded-lg p-4">
            <p className="text-sm text-gray-400">Overall Health Score</p>
            <div className="flex items-center mt-2">
              <div className="flex-1 bg-dark-700 rounded-full h-3 mr-3">
                <div
                  className="bg-green-500 h-3 rounded-full"
                  style={{ width: `${vegetation.overall_health_score}%` }}
                ></div>
              </div>
              <span className="text-xl font-bold text-green-400">
                {vegetation.overall_health_score}%
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Environmental Map */}
      {zones && (
        <div className="card">
          <h3 className="text-lg font-semibold text-white mb-4">
            Environmental Zones Map
          </h3>
          <div className="h-96 rounded-lg overflow-hidden">
            <MapContainer
              center={zones.center}
              zoom={zones.zoom_level}
              style={{ height: "100%", width: "100%" }}
              className="z-0"
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="&copy; OpenStreetMap contributors"
              />

              {Object.entries(zones.zones).map(([key, zone]) => (
                <Polygon
                  key={key}
                  positions={zone.coordinates}
                  pathOptions={{
                    color:
                      zone.health === "healthy"
                        ? "#22c55e"
                        : zone.health === "moderate"
                          ? "#eab308"
                          : zone.health === "degraded"
                            ? "#ef4444"
                            : "#0ea5e9",
                    fillColor:
                      zone.health === "healthy"
                        ? "#22c55e"
                        : zone.health === "moderate"
                          ? "#eab308"
                          : zone.health === "degraded"
                            ? "#ef4444"
                            : "#0ea5e9",
                    fillOpacity: 0.3,
                  }}
                >
                  <Popup>
                    <div className="text-dark-900">
                      <h4 className="font-semibold">{zone.name}</h4>
                      <p className="text-sm">Area: {zone.area_km2} km²</p>
                      {zone.health && (
                        <p className="text-sm">Health: {zone.health}</p>
                      )}
                      {zone.status && (
                        <p className="text-sm">Status: {zone.status}</p>
                      )}
                    </div>
                  </Popup>
                </Polygon>
              ))}
            </MapContainer>
          </div>
          <div className="mt-4 flex items-center justify-center space-x-6 text-sm">
            <div className="flex items-center">
              <div className="w-4 h-4 bg-blue-500 rounded mr-2"></div>
              <span className="text-gray-400">Mining Area</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
              <span className="text-gray-400">Healthy</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-yellow-500 rounded mr-2"></div>
              <span className="text-gray-400">Moderate</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-red-500 rounded mr-2"></div>
              <span className="text-gray-400">Degraded</span>
            </div>
          </div>
        </div>
      )}

      {/* Land Change Comparison */}
      {landChange && (
        <div className="card">
          <h3 className="text-lg font-semibold text-white mb-4">
            Land Change Analysis (Before/After Mining)
          </h3>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={comparisonData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="category" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #334155",
                }}
                labelStyle={{ color: "#e2e8f0" }}
              />
              <Bar dataKey="before" fill="#22c55e" name="Before (2020)" />
              <Bar dataKey="after" fill="#ef4444" name="After (2026)" />
            </BarChart>
          </ResponsiveContainer>

          <div className="mt-6 bg-orange-500/20 border border-orange-500/50 rounded-lg p-4">
            <div className="flex items-start">
              <AlertCircle className="h-5 w-5 text-orange-500 mr-2 mt-0.5" />
              <div>
                <h4 className="font-semibold text-orange-400 mb-2">
                  Impact Assessment
                </h4>
                <p className="text-gray-300 text-sm mb-3">
                  {landChange.impact_assessment}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                  <div>
                    <p className="text-gray-400">Vegetation Loss</p>
                    <p className="text-lg font-semibold text-white">
                      {landChange.changes.vegetation_loss_percentage}%
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-400">Forest Loss</p>
                    <p className="text-lg font-semibold text-white">
                      {landChange.changes.forest_loss_km2} km²
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-400">New Barren Land</p>
                    <p className="text-lg font-semibold text-white">
                      {landChange.changes.new_barren_land_km2} km²
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Environment;
