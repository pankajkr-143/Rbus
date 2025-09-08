import React from 'react';
import { TripWithDetails } from '../types';
import { useAppStore } from '../store';
import { formatTime, formatCurrency } from '../utils';
import { MapPin, Clock, Users, Star, Wifi, Zap, Droplets, Shield, Bus } from 'lucide-react';

interface Props {
  trip: TripWithDetails;
}

const TripCard: React.FC<Props> = ({ trip }) => {
  const { setCurrentTrip, setCurrentStep } = useAppStore();

  const handleSelectSeats = () => {
    setCurrentTrip(trip);
    setCurrentStep('details');
  };

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case 'wifi': return <Wifi className="w-4 h-4" />;
      case 'charging point': return <Zap className="w-4 h-4" />;
      case 'water bottle': return <Droplets className="w-4 h-4" />;
      case 'gps tracking': return <Shield className="w-4 h-4" />;
      default: return <Star className="w-4 h-4" />;
    }
  };

  const getBusTypeColor = (type: string) => {
    switch (type) {
      case 'AC': return 'from-green-500 to-emerald-500';
      case 'NON_AC': return 'from-orange-500 to-red-500';
      default: return 'from-purple-500 to-pink-500';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'SLEEPER': return 'from-blue-500 to-cyan-500';
      case 'SEMI_SLEEPER': return 'from-purple-500 to-pink-500';
      case 'SEATER': return 'from-yellow-500 to-orange-500';
      default: return 'from-gray-500 to-slate-500';
    }
  };

  return (
    <div className="bg-gradient-to-br from-white via-blue-50 to-purple-50 rounded-xl shadow-2xl hover:shadow-purple-500/25 transition-all border border-white/50 overflow-hidden transform hover:scale-105 hover:rotate-1 duration-300 backdrop-blur-sm relative group">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute -top-20 -right-20 w-32 h-32 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-20 -left-20 w-24 h-24 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-full opacity-20 animate-bounce"></div>
      </div>

      <div className="p-6 relative z-10">
        {/* Header with operator and bus details */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                <Bus className="w-4 h-4 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">{trip.operator.name}</h3>
              {trip.operator.verified && (
                <Shield className="w-4 h-4 text-green-500 animate-pulse" />
              )}
            </div>
            <p className="text-sm text-gray-600">{trip.bus.name}</p>
            
            {/* Bus Type and Category Badges */}
            <div className="flex items-center space-x-2 mt-2">
              <span className={`px-2 py-1 text-xs font-medium text-white rounded-full bg-gradient-to-r ${getBusTypeColor(trip.bus.type)}`}>
                {trip.bus.type}
              </span>
              <span className={`px-2 py-1 text-xs font-medium text-white rounded-full bg-gradient-to-r ${getCategoryColor(trip.bus.category)}`}>
                {trip.bus.category.replace('_', ' ')}
              </span>
            </div>
            
            <div className="flex items-center space-x-4 mt-2">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current animate-pulse" />
                <span className="text-sm font-medium text-gray-700">{trip.operator.rating}</span>
              </div>
              <span className="text-xs text-gray-500">•</span>
              <span className="text-xs text-gray-500">{trip.operator.totalTrips} trips</span>
            </div>
          </div>
          
          <div className="text-right transform group-hover:scale-110 transition-transform duration-300">
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {formatCurrency(trip.startingPrice)}
            </div>
            <div className="text-sm text-gray-500">onwards</div>
          </div>
        </div>

        {/* Journey details */}
        <div className="flex items-center justify-between mb-4">
          <div className="text-center transform group-hover:scale-105 transition-transform duration-300">
            <div className="text-lg font-semibold text-gray-900">
              {formatTime(trip.departureTime)}
            </div>
            <div className="text-sm text-gray-600">{trip.boardingPoints[0]?.name}</div>
          </div>
          
          <div className="flex-1 mx-4">
            <div className="flex items-center justify-center space-x-2">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent"></div>
              <div className="text-xs bg-gradient-to-r from-purple-500 to-pink-500 text-white px-2 py-1 rounded font-medium shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                {trip.duration}
              </div>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent"></div>
            </div>
          </div>
          
          <div className="text-center transform group-hover:scale-105 transition-transform duration-300">
            <div className="text-lg font-semibold text-gray-900">
              {formatTime(trip.arrivalTime)}
            </div>
            <div className="text-sm text-gray-600">{trip.droppingPoints[0]?.name}</div>
          </div>
        </div>

        {/* Amenities */}
        <div className="flex items-center space-x-4 mb-4">
          {trip.bus.amenities.slice(0, 4).map((amenity, index) => (
            <div key={index} className="flex items-center space-x-1 text-gray-600 transform hover:scale-110 transition-transform duration-300">
              <div className="w-6 h-6 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
                {getAmenityIcon(amenity)}
              </div>
              <span className="text-xs">{amenity}</span>
            </div>
          ))}
          {trip.bus.amenities.length > 4 && (
            <span className="text-xs text-gray-500">+{trip.bus.amenities.length - 4} more</span>
          )}
        </div>

        {/* Availability and action */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4 text-green-500 animate-pulse" />
              <span className="text-sm text-gray-600">
                {trip.availableSeats} seats available
              </span>
            </div>
            {trip.isLiveTracked && (
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs text-green-600 font-medium">Live Tracking</span>
              </div>
            )}
          </div>
          
          <button
            onClick={handleSelectSeats}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all font-medium shadow-lg transform hover:scale-105 hover:shadow-xl"
          >
            Select Seats
          </button>
        </div>

        {/* Policies */}
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-gray-600">
            <div className="flex items-center space-x-1">
              <span className="text-purple-500">🔄</span>
              <span>{trip.cancellationPolicy}</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="text-purple-500">📅</span>
              <span>{trip.reschedulePolicy}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripCard;