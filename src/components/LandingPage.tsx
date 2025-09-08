import React from 'react';
import SearchForm from './SearchForm';
import { useAppStore } from '../store';
import { popularRoutes, mockOffers } from '../data/mockData';
import { TrendingUp, Star, Shield, Clock, Users, MapPin, Bus, Award, Phone } from 'lucide-react';

const LandingPage: React.FC = () => {
  const { setSearchParams, setCurrentStep } = useAppStore();

  const handleRouteClick = (route: any) => {
    // This would typically set from/to cities based on route data
    setCurrentStep('search');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-10 animate-spin"></div>
      </div>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="text-center mb-12">
            <div className="mb-6 transform hover:scale-105 transition-transform duration-500">
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-2xl">
                Rishabh<span className="text-yellow-400 animate-pulse">Travells</span>
              </h1>
              <p className="text-2xl text-yellow-100 font-medium drop-shadow-lg">India's Largest Online Bus Ticket Booking Platform</p>
            </div>
            <p className="text-lg text-blue-100 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
              Book bus tickets online and get exciting offers on bus booking. 
              Choose from 2,300+ bus operators and 100,000+ routes across India.
            </p>
          </div>

          {/* Search Form */}
          <div className="max-w-5xl mx-auto transform hover:scale-105 transition-transform duration-500">
            <SearchForm />
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            {[
              { icon: <Users className="w-8 h-8" />, number: '18M+', label: 'Happy Customers', color: 'from-pink-500 to-rose-500' },
              { icon: <Bus className="w-8 h-8" />, number: '2,300+', label: 'Bus Operators', color: 'from-blue-500 to-cyan-500' },
              { icon: <MapPin className="w-8 h-8" />, number: '100K+', label: 'Routes', color: 'from-green-500 to-emerald-500' },
              { icon: <Star className="w-8 h-8" />, number: '4.5★', label: 'Customer Rating', color: 'from-yellow-500 to-orange-500' },
            ].map((stat, index) => (
              <div key={index} className="text-center transform hover:scale-110 transition-all duration-300 hover:rotate-3">
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${stat.color} rounded-full mb-4 shadow-2xl animate-pulse`}>
                  <div className="text-white">{stat.icon}</div>
                </div>
                <div className="text-2xl font-bold text-white mb-1 drop-shadow-lg">{stat.number}</div>
                <div className="text-blue-100 text-sm drop-shadow-md">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Popular Routes */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 py-16 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-blue-900/20"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4 drop-shadow-lg">Popular Bus Routes</h2>
            <p className="text-blue-200">Most searched bus routes this month</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularRoutes.map((route, index) => (
              <button
                key={index}
                onClick={() => handleRouteClick(route)}
                className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-xl p-6 hover:shadow-2xl hover:border-purple-300 transition-all group text-left transform hover:scale-105 hover:-rotate-1 duration-300"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                      {route.from}
                    </div>
                    <div className="text-purple-500 text-sm font-medium">to</div>
                    <div className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                      {route.to}
                    </div>
                  </div>
                  <TrendingUp className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition-colors" />
                </div>
                <div className="text-sm text-gray-600">
                  {route.trips} buses available
                </div>
                <div className="mt-3 text-xs text-purple-600 font-medium">
                  Book Now →
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Offers Section */}
      <div className="bg-gradient-to-r from-indigo-900 to-purple-900 py-16 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-purple-500/10"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4 drop-shadow-lg">Exclusive Offers</h2>
            <p className="text-purple-200">Save more on your bus bookings with Rishabh Travels</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {mockOffers.map((offer, index) => (
              <div
                key={offer.id}
                className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl overflow-hidden shadow-2xl hover:shadow-purple-500/50 transition-all transform hover:scale-105 hover:rotate-1 duration-300"
              >
                <div className="p-8 text-white relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-700 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="text-4xl font-bold mb-2 animate-pulse">
                          {offer.code === 'WEEKEND20' ? '20%' : '₹150'} OFF
                        </div>
                        <div className="text-pink-100 text-sm">Use code: {offer.code}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">{offer.title}</div>
                        <div className="text-pink-100 text-sm">{offer.description}</div>
                      </div>
                    </div>
                    <button className="bg-white text-purple-600 px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors font-semibold transform hover:scale-105">
                      Use This Offer
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="bg-gradient-to-r from-slate-900 to-gray-900 py-16 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-cyan-500/10"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4 drop-shadow-lg">Why Choose Rishabh Travels?</h2>
            <p className="text-blue-200">Experience the best in bus travel booking</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Shield className="w-12 h-12" />,
                title: 'Safe & Secure',
                description: 'All payments are secured with bank-level encryption and verified operators',
                color: 'from-green-500 to-emerald-500'
              },
              {
                icon: <Clock className="w-12 h-12" />,
                title: 'Live Tracking',
                description: 'Track your bus in real-time and get accurate arrival predictions',
                color: 'from-blue-500 to-cyan-500'
              },
              {
                icon: <Award className="w-12 h-12" />,
                title: 'Best Prices',
                description: 'Compare prices across operators and get the best deals with instant refunds',
                color: 'from-yellow-500 to-orange-500'
              }
            ].map((feature, index) => (
              <div key={index} className="text-center transform hover:scale-105 transition-all duration-300 hover:rotate-2">
                <div className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br ${feature.color} rounded-full mb-6 shadow-2xl animate-pulse`}>
                  <div className="text-white">{feature.icon}</div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-4 drop-shadow-md">{feature.title}</h3>
                <p className="text-blue-200 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Download App Section */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 py-16 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-700/20 to-pink-700/20"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl font-bold text-white mb-4 drop-shadow-lg">Download Rishabh Travels App</h2>
          <p className="text-purple-100 text-lg mb-8">
            Get the best bus booking experience on your mobile device
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors font-semibold transform hover:scale-105 hover:rotate-1 duration-300 shadow-2xl">
              Download on App Store
            </button>
            <button className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors font-semibold transform hover:scale-105 hover:-rotate-1 duration-300 shadow-2xl">
              Download on Google Play
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gradient-to-r from-gray-900 to-black py-12 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-white text-lg font-semibold mb-4">Rishabh Travels</h3>
              <p className="text-gray-400 text-sm">
                India's largest online bus ticket booking platform
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="text-gray-400 text-sm space-y-2">
                <li>About Us</li>
                <li>Contact</li>
                <li>Careers</li>
                <li>Terms & Conditions</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="text-gray-400 text-sm space-y-2">
                <li>Help Center</li>
                <li>Refund Policy</li>
                <li>Privacy Policy</li>
                <li>FAQs</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <div className="text-gray-400 text-sm space-y-2">
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  <span>1800-200-1200</span>
                </div>
                <div>support@Rishabh Travels.in</div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2024 Rishabh Travels. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;