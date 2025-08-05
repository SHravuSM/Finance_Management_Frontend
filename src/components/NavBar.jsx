import React, { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { NavLink } from "react-router-dom";

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <span className="ml-2 text-xl font-semibold text-gray-900">
                Finance Manager
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a
                href="#features"
                className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium"
              >
                AI Features
              </a>
              <a
                href="#pricing"
                className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium"
              >
                Pricing
              </a>
              <a
                href="#testimonials"
                className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium"
              >
                Success Stories
              </a>
              <a
                href="#demo"
                className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium"
              >
                AI Demo
              </a>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <NavLink
              to="/continue"
              className="text-gray-600 hover:text-gray-900 px-4 py-2 text-sm font-medium"
            >
              Sign In
            </NavLink>
            <a href="#order" className="bg-gray-900 text-white px-6 py-2 text-sm font-medium hover:bg-gray-800">
              Order Now
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-gray-900 p-2"
            >
              {isMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <a
              href="#features"
              className="block px-3 py-2 text-gray-600 hover:text-gray-900"
            >
              AI Features
            </a>
            <a
              href="#pricing"
              className="block px-3 py-2 text-gray-600 hover:text-gray-900"
            >
              Pricing
            </a>
            <a
              href="#testimonials"
              className="block px-3 py-2 text-gray-600 hover:text-gray-900"
            >
              Success Stories
            </a>
            <a
              href="#demo"
              className="block px-3 py-2 text-gray-600 hover:text-gray-900"
            >
              AI Demo
            </a>
            <div className="pt-4 pb-2 border-t border-gray-200">
              <button className="block w-full text-left px-3 py-2 text-gray-600 hover:text-gray-900">
                Sign In
              </button>
              <button className="block w-full text-left px-3 py-2 bg-gray-900 text-white mt-2 hover:bg-gray-800">
                Try AI Free
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
