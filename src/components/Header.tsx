import React, { useState } from 'react';
import { useAppStore } from '../store';
import { Menu, X, Bus, Shield } from 'lucide-react';
import AuthModal from './AuthModal';

const Header: React.FC = () => {
  const { 
    isAuthenticated, 
    user, 
    setShowAuthModal, 
    logoutAdmin, 
    isAdmin 
  } = useAppStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSignIn = () => {
    setShowAuthModal(true);
  };

  const handleLogout = () => {
    if (isAdmin) {
      logoutAdmin();
    } else {
      // Handle regular user logout
    }
  };

  return (
    <>
      <header className="bg-gradient-to-r from-purple-900 via-indigo-900 to-blue-900 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-full opacity-20 animate-bounce"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-10 animate-spin"></div>
        </div>

        {/* Pulsing Top Border */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 animate-pulse"></div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3 transform hover:scale-105 transition-transform duration-300">
              <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center shadow-lg">
                <Bus className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-bold text-xl">RishabhTravells</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-purple-100 hover:text-yellow-300 transition-colors transform hover:scale-110 hover:rotate-1 duration-300">Bus Tickets</a>
              <a href="#" className="text-purple-100 hover:text-yellow-300 transition-colors transform hover:scale-110 hover:rotate-1 duration-300">Hotels</a>
              <a href="#" className="text-purple-100 hover:text-yellow-300 transition-colors transform hover:scale-110 hover:rotate-1 duration-300">Train Tickets</a>
              <a href="#" className="text-purple-100 hover:text-yellow-300 transition-colors transform hover:scale-110 hover:rotate-1 duration-300">Cabs</a>
              <a href="#" className="text-purple-100 hover:text-yellow-300 transition-colors transform hover:scale-110 hover:rotate-1 duration-300">Offers</a>
            </nav>

            {/* Right Section */}
            <div className="flex items-center space-x-4">
              {/* Phone Number */}
              <div className="hidden lg:flex items-center space-x-2 text-purple-100 bg-purple-800/30 px-3 py-2 rounded-lg backdrop-blur-sm border border-purple-500/30 transform hover:scale-105 transition-all duration-300">
                <span className="text-sm">📞 1800-200-1200</span>
              </div>

              {/* Admin Status or Auth Button */}
              {isAdmin ? (
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-2 rounded-lg">
                    <Shield className="w-4 h-4" />
                    <span className="text-sm font-medium">Admin</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="bg-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-colors transform hover:scale-105"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleSignIn}
                  className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-2 rounded-lg hover:from-pink-600 hover:to-purple-700 transition-all font-medium shadow-lg transform hover:scale-105"
                >
                  Sign In
                </button>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-purple-300 hover:text-white"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-purple-800/20 backdrop-blur-sm border-t border-purple-700/30">
            <div className="px-4 py-4 space-y-3">
              <a href="#" className="block text-purple-100 hover:text-yellow-300 transition-colors py-2">Bus Tickets</a>
              <a href="#" className="block text-purple-100 hover:text-yellow-300 transition-colors py-2">Hotels</a>
              <a href="#" className="block text-purple-100 hover:text-yellow-300 transition-colors py-2">Train Tickets</a>
              <a href="#" className="block text-purple-100 hover:text-yellow-300 transition-colors py-2">Cabs</a>
              <a href="#" className="block text-purple-100 hover:text-yellow-300 transition-colors py-2">Offers</a>
              <div className="pt-2 border-t border-purple-700/30">
                <div className="text-purple-100 text-sm py-2">📞 1800-200-1200</div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;