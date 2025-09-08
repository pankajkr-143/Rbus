import React, { useState } from 'react';
import { useAppStore } from '../store';
import { X, Bus, Shield, Eye, EyeOff } from 'lucide-react';

const AuthModal: React.FC = () => {
  const { showAuthModal, setShowAuthModal, setUser, loginAsAdmin, isAdmin } = useAppStore();
  const [authMethod, setAuthMethod] = useState<'phone' | 'email'>('phone');
  const [isSignUp, setIsSignUp] = useState(false);
  const [isAdminLogin, setIsAdminLogin] = useState(false);
  
  // User auth state
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  // Admin auth state
  const [adminUsername, setAdminUsername] = useState('');
  const [adminPassword, setAdminPassword] = useState('');

  const handleClose = () => {
    setShowAuthModal(false);
    resetForm();
  };

  const resetForm = () => {
    setPhone('');
    setEmail('');
    setOtp('');
    setName('');
    setShowOtp(false);
    setAdminUsername('');
    setAdminPassword('');
    setIsAdminLogin(false);
  };

  const handleSendOtp = () => {
    if (authMethod === 'phone' && phone.length === 10) {
      setShowOtp(true);
    } else if (authMethod === 'email' && email) {
      setShowOtp(true);
    }
  };

  const handleVerifyOtp = () => {
    if (otp.length === 6) {
      // Mock OTP verification
      const mockUser = {
        id: 'user1',
        name: name || 'User',
        phone: phone || '9876543210',
        email: email || 'user@example.com',
        isVerified: true,
        loyaltyTier: 'SILVER' as const,
        walletBalance: 500,
        role: 'USER' as const
      };
      setUser(mockUser);
      handleClose();
    }
  };

  const handleAdminLogin = () => {
    if (adminUsername && adminPassword) {
      const success = loginAsAdmin(adminUsername, adminPassword);
      if (success) {
        handleClose();
      } else {
        alert('Invalid admin credentials');
      }
    }
  };

  if (!showAuthModal) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-red-600 to-red-700 rounded-lg flex items-center justify-center">
              <Bus className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">
              {isAdminLogin ? 'Admin Login' : (isSignUp ? 'Sign Up' : 'Sign In')}
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Admin Login Form */}
        {isAdminLogin ? (
          <div className="p-6 space-y-4">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Admin Access</h3>
              <p className="text-sm text-gray-600">Enter your admin credentials</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Username
              </label>
              <input
                type="text"
                value={adminUsername}
                onChange={(e) => setAdminUsername(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                placeholder="Enter username"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="Enter password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              onClick={handleAdminLogin}
              className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-3 rounded-lg hover:from-red-700 hover:to-red-800 transition-all font-medium transform hover:scale-105"
            >
              Login as Admin
            </button>

            <div className="text-center">
              <button
                onClick={() => setIsAdminLogin(false)}
                className="text-red-600 hover:text-red-700 font-medium"
              >
                Back to User Login
              </button>
            </div>

            {/* Admin Credentials Info */}
            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="text-sm text-yellow-800">
                <div className="font-medium mb-2">Demo Admin Credentials:</div>
                <div>Username: <span className="font-mono">admin</span></div>
                <div>Password: <span className="font-mono">admin123</span></div>
              </div>
            </div>
          </div>
        ) : (
          /* User Auth Form */
          <div className="p-6 space-y-4">
            {/* Auth Method Toggle */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setAuthMethod('phone')}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                  authMethod === 'phone'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Phone
              </button>
              <button
                onClick={() => setAuthMethod('email')}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                  authMethod === 'email'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Email
              </button>
            </div>

            {!showOtp ? (
              <>
                {authMethod === 'phone' ? (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      placeholder="Enter 10-digit phone number"
                      maxLength={10}
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      placeholder="Enter your email"
                    />
                  </div>
                )}

                {isSignUp && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      placeholder="Enter your full name"
                    />
                  </div>
                )}

                <button
                  onClick={handleSendOtp}
                  className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-3 rounded-lg hover:from-red-700 hover:to-red-800 transition-all font-medium transform hover:scale-105"
                >
                  {isSignUp ? 'Send OTP' : 'Send OTP'}
                </button>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Enter OTP
                  </label>
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-center text-lg font-mono"
                    placeholder="000000"
                    maxLength={6}
                  />
                </div>

                <button
                  onClick={handleVerifyOtp}
                  className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-3 rounded-lg hover:from-red-700 hover:to-red-800 transition-all font-medium transform hover:scale-105"
                >
                  {isSignUp ? 'Complete Sign Up' : 'Verify OTP'}
                </button>
              </>
            )}

            {/* Toggle between Sign In and Sign Up */}
            <div className="text-center">
              <button
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-red-600 hover:text-red-700 font-medium"
              >
                {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
              </button>
            </div>

            {/* Admin Login Option */}
            <div className="text-center pt-4 border-t border-gray-100">
              <button
                onClick={() => setIsAdminLogin(true)}
                className="text-purple-600 hover:text-purple-700 font-medium flex items-center justify-center space-x-2 mx-auto"
              >
                <Shield className="w-4 h-4" />
                <span>Admin Login</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthModal;