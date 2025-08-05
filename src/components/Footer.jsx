export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <span className="text-xl font-bold">Finance Manager</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Pioneering the future of personal finance with advanced artificial
              intelligence and machine learning technology.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">AI Features</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white">
                  Smart Analytics
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Predictive Insights
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  AI Assistant
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Fraud Detection
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white">
                  About AI Team
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  AI Research
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white">
                  AI Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Community
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Privacy & AI
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>
            &copy; 2025 FinanceAI. Powered by Advanced Machine Learning. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
