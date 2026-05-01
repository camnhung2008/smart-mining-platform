import { Link } from "react-router-dom";
import {
  Shield,
  Leaf,
  Zap,
  ArrowRight,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";

const Home = () => {
  const modules = [
    {
      title: "Mine Safety Monitoring",
      description:
        "AI-powered real-time monitoring of underground mining conditions with predictive safety analytics.",
      icon: Shield,
      path: "/safety",
      color: "primary",
      stats: { label: "Sensors Active", value: "12" },
    },
    {
      title: "Environmental Monitoring",
      description:
        "Track vegetation health, land changes, and environmental impact using advanced mapping technology.",
      icon: Leaf,
      path: "/environment",
      color: "green",
      stats: { label: "Area Monitored", value: "31.7 km²" },
    },
    {
      title: "Energy Efficiency",
      description:
        "Optimize energy consumption with renewable integration and AI-driven recommendations.",
      icon: Zap,
      path: "/energy",
      color: "yellow",
      stats: { label: "Efficiency Score", value: "82%" },
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center py-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Smart Mining Sustainability Platform
        </h1>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          Leveraging AI, IoT, and Environmental Science to create safer, more
          sustainable mining operations
        </p>
      </div>

      {/* Key Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-gradient-to-br from-primary-600/20 to-primary-900/20 border border-primary-500/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Safety Status</p>
              <p className="text-3xl font-bold text-green-400">Normal</p>
            </div>
            <Shield className="h-12 w-12 text-primary-500" />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-green-600/20 to-green-900/20 border border-green-500/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Vegetation Health</p>
              <p className="text-3xl font-bold text-green-400">72%</p>
            </div>
            <Leaf className="h-12 w-12 text-green-500" />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-yellow-600/20 to-yellow-900/20 border border-yellow-500/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Energy Efficiency</p>
              <p className="text-3xl font-bold text-yellow-400">82%</p>
            </div>
            <Zap className="h-12 w-12 text-yellow-500" />
          </div>
        </div>
      </div>

      {/* Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {modules.map((module) => {
          const Icon = module.icon;
          return (
            <Link
              key={module.path}
              to={module.path}
              className="card hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-dark-700 hover:border-primary-500/50"
            >
              <div className="flex items-center mb-4">
                <div className={`p-3 rounded-lg bg-${module.color}-500/20`}>
                  <Icon className={`h-8 w-8 text-${module.color}-500`} />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                {module.title}
              </h3>
              <p className="text-gray-400 mb-4 text-sm">{module.description}</p>

              <div className="flex items-center justify-between pt-4 border-t border-dark-700">
                <div>
                  <p className="text-xs text-gray-500">{module.stats.label}</p>
                  <p className="text-lg font-semibold text-white">
                    {module.stats.value}
                  </p>
                </div>
                <ArrowRight className="h-5 w-5 text-gray-500" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Features Section */}
      <div className="card mt-8">
        <h2 className="text-2xl font-bold text-white mb-6">
          Platform Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start space-x-3">
            <TrendingUp className="h-6 w-6 text-primary-500 mt-1" />
            <div>
              <h3 className="font-semibold text-white mb-1">
                Real-Time Monitoring
              </h3>
              <p className="text-gray-400 text-sm">
                Continuous sensor data collection and analysis with instant
                alerts
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <AlertTriangle className="h-6 w-6 text-yellow-500 mt-1" />
            <div>
              <h3 className="font-semibold text-white mb-1">AI Predictions</h3>
              <p className="text-gray-400 text-sm">
                Machine learning models predict safety risks and optimize
                operations
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Leaf className="h-6 w-6 text-green-500 mt-1" />
            <div>
              <h3 className="font-semibold text-white mb-1">
                Environmental Impact
              </h3>
              <p className="text-gray-400 text-sm">
                Track and minimize environmental footprint with data-driven
                insights
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Zap className="h-6 w-6 text-yellow-500 mt-1" />
            <div>
              <h3 className="font-semibold text-white mb-1">
                Energy Optimization
              </h3>
              <p className="text-gray-400 text-sm">
                Reduce costs and emissions through renewable energy integration
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
