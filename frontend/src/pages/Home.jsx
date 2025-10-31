import React from 'react';
import { Link } from 'react-router-dom';

const heroImage = 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1470&q=80';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-gray-100 flex flex-col items-center justify-center">
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div> {/* Dark overlay */}
      </div>

      {/* Main Content */}
      <div className="relative z-10 p-8 md:p-12 rounded-3xl shadow-2xl text-center max-w-4xl mx-4 bg-white/90 backdrop-blur-md">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900 animate-fadeIn">
          Welcome to <span className="text-blue-600">FoodFasty</span>
        </h1>
        <p className="text-gray-700 mb-6 text-lg md:text-xl">
          Your favorite meals, lightning-fast delivery right to your doorstep.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <Link
            to="/menu"
            className="inline-block px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-700 text-white font-semibold rounded-full shadow-lg hover:scale-105 transform transition duration-300"
          >
            Browse Menu
          </Link>
          <a
            href="#download"
            className="inline-block px-6 py-3 bg-green-500 text-white font-semibold rounded-full shadow-lg hover:scale-105 transform transition duration-300"
          >
            Download App
          </a>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4 text-left">
          <div className="flex items-start gap-3">
            <span className="text-2xl">🚀</span>
            <div>
              <h3 className="font-semibold text-gray-900">Fast Delivery</h3>
              <p className="text-gray-700 text-sm">Get your food delivered in under 30 minutes.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-2xl">📍</span>
            <div>
              <h3 className="font-semibold text-gray-900">Live Tracking</h3>
              <p className="text-gray-700 text-sm">Track your order in real-time from kitchen to doorstep.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-2xl">🍕</span>
            <div>
              <h3 className="font-semibold text-gray-900">Variety of Cuisine</h3>
              <p className="text-gray-700 text-sm">Choose from a wide range of restaurants and dishes.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-2xl">💳</span>
            <div>
              <h3 className="font-semibold text-gray-900">Secure Payment</h3>
              <p className="text-gray-700 text-sm">Pay online safely with multiple payment options.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}