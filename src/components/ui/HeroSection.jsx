import {
  ShieldCheckIcon,
  ArrowTrendingUpIcon,
  CpuChipIcon,
  LightBulbIcon,
  EyeIcon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";

export default function Hero_Section() {
  return (
    <section className="relative bg-gray-50 pt-16 pb-20 sm:pt-24 sm:pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center px-4 py-2 bg-gray-100 text-sm font-medium text-gray-700 mb-6">
            <CpuChipIcon className="h-4 w-4 mr-2" />
            Powered by Advanced AI & Machine Learning
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Your AI-Powered
            <span className="text-gray-600"> Financial Intelligence</span>
          </h1>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Experience the future of finance management with AI that learns your
            habits, predicts your needs, and optimizes your financial decisions
            in real-time. Join 250,000+ users already benefiting from AI-driven
            insights.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/dashboard" className="bg-gray-900 text-white px-8 py-4 text-lg font-semibold hover:bg-gray-800">
              Experience AI Magic
            </Link>
            <button className="border border-gray-300 text-gray-700 px-8 py-4 text-lg font-semibold hover:border-gray-400 hover:bg-gray-50 flex items-center">
              <EyeIcon className="h-5 w-5 mr-2" />
              See AI in Action
            </button>
          </div>
          <div className="mt-6 text-sm text-gray-500">
            ✓ No credit card required ✓ AI learns from day one ✓ Cancel anytime
          </div>
        </div>

        {/* AI Dashboard Preview */}
        <div className="mt-16 relative">
          <div className="bg-white border border-gray-200 overflow-hidden">
            <div className="bg-gray-900 h-8 flex items-center px-4">
              <div className="flex space-x-2">
                <div className="w-3 h-3 bg-gray-600"></div>
                <div className="w-3 h-3 bg-gray-600"></div>
                <div className="w-3 h-3 bg-gray-600"></div>
              </div>
              <div className="ml-auto flex items-center text-white text-xs">
                <CpuChipIcon className="h-3 w-3 mr-1" />
                AI Active
              </div>
            </div>
            <div className="p-8 bg-white">
              {/* AI Insights Panel */}
              <div className="mb-6 bg-gray-50 p-4 border border-gray-200">
                <div className="flex items-center mb-2">
                  <LightBulbIcon className="h-5 w-5 text-gray-600 mr-2" />
                  <span className="text-sm font-semibold text-gray-800">
                    AI Insight
                  </span>
                </div>
                <p className="text-sm text-gray-700">
                  "Based on your spending patterns, you could save an additional
                  $247 this month by optimizing your subscription services.
                  Would you like me to analyze them?"
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 border border-gray-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">
                        AI Predicted Balance
                      </p>
                      <p className="text-2xl font-bold text-gray-900">
                        $12,847.32
                      </p>
                      <p className="text-xs text-gray-500">↗ 94% accuracy</p>
                    </div>
                    <ArrowTrendingUpIcon className="h-8 w-8 text-gray-400" />
                  </div>
                </div>
                <div className="bg-white p-6 border border-gray-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Smart Categories</p>
                      <p className="text-2xl font-bold text-gray-900">8 Auto</p>
                      <p className="text-xs text-gray-500">AI categorized</p>
                    </div>
                    <CpuChipIcon className="h-8 w-8 text-gray-400" />
                  </div>
                </div>
                <div className="bg-white p-6 border border-gray-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Risk Score</p>
                      <p className="text-2xl font-bold text-gray-900">Low</p>
                      <p className="text-xs text-gray-500">AI monitored</p>
                    </div>
                    <ShieldCheckIcon className="h-8 w-8 text-gray-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
