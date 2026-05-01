import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Sensor API
export const getSensors = () => api.get("/sensors");
export const getSensorHistory = (hours = 24) =>
  api.get(`/sensors/history?hours=${hours}`);
export const predictSafety = (data) => api.post("/predict", data);
export const getAlerts = () => api.get("/alerts");

// Environment API
export const getEnvironmentMetrics = () => api.get("/environment");
export const getVegetationAnalysis = () => api.get("/environment/vegetation");
export const getLandChange = () => api.get("/environment/land-change");
export const getEnvironmentalZones = () => api.get("/environment/zones");

// Energy API
export const getEnergyMetrics = () => api.get("/energy");
export const getConsumptionHistory = (days = 7) =>
  api.get(`/energy/consumption?days=${days}`);
export const optimizeEnergy = (data) => api.post("/energy/optimize", data);
export const getEnergyRecommendations = () =>
  api.get("/energy/recommendations");

export default api;
