import {
  ShieldCheckIcon,
  ArrowTrendingUpIcon,
  DevicePhoneMobileIcon,
  CheckCircleIcon,
  StarIcon,
  CpuChipIcon,
  LightBulbIcon,
  EyeIcon,
} from "@heroicons/react/24/outline";
import NavBar from "./NavBar";
import Hero_Section from "./HeroSection";
import Footer from "./Footer";
import SignupForm from "./SignupForm ";

const Landing_Page = () => {

  const aiFeatures = [
    {
      icon: <CpuChipIcon className="h-6 w-6" />,
      title: "AI-Powered Insights",
      description:
        "Machine learning algorithms analyze your spending patterns to provide personalized financial insights and actionable recommendations.",
    },
    {
      icon: <LightBulbIcon className="h-6 w-6" />,
      title: "Smart Budget Optimization",
      description:
        "AI automatically categorizes transactions, predicts future expenses, and suggests optimal budget allocations based on your lifestyle.",
    },
    {
      icon: <EyeIcon className="h-6 w-6" />,
      title: "Predictive Analytics",
      description:
        "Advanced forecasting models predict cash flow, identify potential financial risks, and recommend proactive financial decisions.",
    },
    {
      icon: <ShieldCheckIcon className="h-6 w-6" />,
      title: "AI Fraud Detection",
      description:
        "Real-time AI monitoring detects unusual spending patterns and potential fraudulent transactions to protect your finances.",
    },
    {
      icon: <ArrowTrendingUpIcon className="h-6 w-6" />,
      title: "Intelligent Investment Advice",
      description:
        "AI-driven portfolio recommendations based on your risk tolerance, financial goals, and market analysis.",
    },
    {
      icon: <DevicePhoneMobileIcon className="h-6 w-6" />,
      title: "Conversational AI Assistant",
      description:
        "Chat with your personal AI financial advisor 24/7 for instant answers, advice, and transaction assistance.",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marketing Director",
      content:
        "The AI insights helped me identify spending patterns I never noticed. I've saved 35% more each month and the predictions are incredibly accurate.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Software Engineer",
      content:
        "The AI assistant feels like having a personal financial advisor. It predicted my car maintenance expense before I even thought about it!",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "Small Business Owner",
      content:
        "The AI-powered fraud detection saved me from a potential $2,000 loss. The smart categorization makes bookkeeping effortless.",
      rating: 5,
    },
  ];

  const pricingPlans = [
    {
      name: "Smart Start",
      price: "Free",
      description: "AI-powered basics for beginners",
      features: [
        "AI transaction categorization",
        "Basic spending insights",
        "Simple budget suggestions",
        "Monthly AI reports",
      ],
      buttonText: "Start with AI",
      featured: false,
    },
    {
      name: "AI Pro",
      price: "$12.99/month",
      description: "Advanced AI financial intelligence",
      features: [
        "Advanced predictive analytics",
        "AI investment recommendations",
        "Conversational AI assistant",
        "Smart goal optimization",
        "AI fraud monitoring",
        "Custom AI insights",
      ],
      buttonText: "Unlock AI Power",
      featured: true,
    },
    {
      name: "AI Enterprise",
      price: "$39.99/month",
      description: "Complete AI financial ecosystem",
      features: [
        "Multi-account AI analysis",
        "Team AI collaboration",
        "Advanced ML forecasting",
        "Custom AI model training",
        "API access for AI features",
        "Dedicated AI specialist",
      ],
      buttonText: "Contact AI Team",
      featured: false,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <NavBar />

      {/* Hero Section */}
      <Hero_Section />

      {/* AI Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-gray-100 text-sm font-medium text-gray-700 mb-6">
              <CpuChipIcon className="h-4 w-4 mr-2" />
              Advanced AI Capabilities
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Financial Intelligence That Actually Thinks
            </h2>
            <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
              Our AI doesn't just track your money—it understands your financial
              behavior and actively works to improve your financial health.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {aiFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 border border-gray-200 hover:border-gray-300"
              >
                <div className="text-gray-600 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Stats Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              AI-Powered Results
            </h2>
            <p className="text-gray-400">
              Real impact from artificial intelligence
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-white">
                97.3%
              </div>
              <div className="text-gray-400 mt-2">Prediction Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-white">
                $5.2B+
              </div>
              <div className="text-gray-400 mt-2">AI-Optimized Savings</div>
            </div>
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-white">
                2.1M+
              </div>
              <div className="text-gray-400 mt-2">AI Insights Generated</div>
            </div>
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-white">
                24/7
              </div>
              <div className="text-gray-400 mt-2">AI Assistant Uptime</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Real People, Real AI Success Stories
            </h2>
            <p className="mt-4 text-xl text-gray-600">
              See how our AI has transformed financial lives around the world.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 border border-gray-200">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon
                      key={i}
                      className="h-5 w-5 text-gray-400 fill-current"
                    />
                  ))}
                  <CpuChipIcon className="h-4 w-4 text-gray-500 ml-2" />
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-600">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section id="order" className="py-10 pt-0 transition-all duration-1000 bg-gray-50">
        <SignupForm />
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Choose Your AI Financial Assistant
            </h2>
            <p className="mt-4 text-xl text-gray-600">
              Every plan includes AI-powered insights. Upgrade for more advanced
              intelligence.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white p-8 border-2 ${
                  plan.featured ? "border-gray-900" : "border-gray-200"
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gray-900 text-white px-4 py-2 text-sm font-semibold flex items-center">
                      <CpuChipIcon className="h-4 w-4 mr-1" />
                      AI Recommended
                    </span>
                  </div>
                )}
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {plan.name}
                  </h3>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-gray-900">
                      {plan.price}
                    </span>
                  </div>
                  <p className="mt-2 text-gray-600">{plan.description}</p>
                </div>
                <ul className="mt-8 space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <CheckCircleIcon className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full mt-8 px-6 py-3 font-semibold ${
                    plan.featured
                      ? "bg-gray-900 text-white hover:bg-gray-800"
                      : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                  }`}
                >
                  {plan.buttonText}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center px-4 py-2 bg-gray-100 text-sm font-medium text-gray-700 mb-6">
            <CpuChipIcon className="h-4 w-4 mr-2" />
            AI-Powered Financial Future
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Let AI Transform Your Financial Life Today
          </h2>
          <p className="mt-4 text-xl text-gray-600">
            Join the AI revolution in personal finance. Your intelligent
            financial assistant is waiting to help you achieve your goals.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-gray-900 text-white px-8 py-4 text-lg font-semibold hover:bg-gray-800 flex items-center">
              <CpuChipIcon className="h-5 w-5 mr-2" />
              Start AI Journey Free
            </button>
            <button className="text-gray-600 hover:text-gray-900 px-8 py-4 text-lg font-semibold flex items-center">
              <EyeIcon className="h-5 w-5 mr-2" />
              Watch AI Demo →
            </button>
          </div>
          <div className="mt-6 text-sm text-gray-500">
            AI learns your patterns instantly • No manual setup • Intelligent
            from day one
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Landing_Page;
