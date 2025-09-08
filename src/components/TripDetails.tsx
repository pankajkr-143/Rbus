import React, { useState } from 'react';
import { useAppStore } from '../store';
import SeatMap from './SeatMap';
import { ArrowLeft, MapPin, Clock, Star, Wifi, Zap, Shield, Bus } from 'lucide-react';
import { formatTime, formatCurrency, calculatePrice } from '../utils';
import { Seat, BusStop } from '../types';

const TripDetails: React.FC = () => {
  const { currentTrip, setCurrentStep, setCart, searchParams } = useAppStore();
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);
  const [selectedBoardingPoint, setSelectedBoardingPoint] = useState<BusStop | null>(null);
  const [selectedDroppingPoint, setSelectedDroppingPoint] = useState<BusStop | null>(null);

  if (!currentTrip) return null;

  const handleSeatSelect = (seat: Seat) => {
    setSelectedSeats(prev => {
      const isSelected = prev.some(s => s.id === seat.id);
      if (isSelected) {
        return prev.filter(s => s.id !== seat.id);
      } else {
        return [...prev, seat];
      }
    });
  };

  const handleContinue = () => {
    if (selectedSeats.length === 0 || !selectedBoardingPoint || !selectedDroppingPoint) {
      return;
    }

    const priceBreakdown = calculatePrice(selectedSeats);
    
    setCart({
      tripId: currentTrip.id,
      selectedSeats,
      boardingPoint: selectedBoardingPoint,
      droppingPoint: selectedDroppingPoint,
      passengers: [],
      addOns: [],
      holdExpiresAt: new Date(Date.now() + 10 * 60 * 1000), // 10 minutes hold
      priceBreakdown
    });

    setCurrentStep('passenger');
  };

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case 'wifi': return <Wifi className="w-5 h-5 text-red-600" />;
      case 'charging point': return <Zap className="w-5 h-5 text-green-600" />;
      case 'gps tracking': return <Shield className="w-5 h-5 text-purple-600" />;
      default: return <Star className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Back button */}
      <button
        onClick={() => setCurrentStep('results')}
        className="flex items-center space-x-2 text-red-600 hover:text-red-700 mb-6 font-medium"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to results</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Trip Details */}
        <div className="lg:col-span-1 space-y-6">
          {/* Basic Info */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <Bus className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">{currentTrip.operator.name}</h2>
                <p className="text-sm text-gray-600">{currentTrip.bus.name}</p>
              </div>
            </div>

            <div className="flex items-center justify-between mb-4">
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-900">
                  {formatTime(currentTrip.departureTime)}
                </div>
                <div className="text-sm text-gray-600">{searchParams.fromCity?.name}</div>
              </div>
              
              <div className="flex-1 mx-4">
                <div className="flex items-center justify-center space-x-2">
                  <div className="flex-1 h-px bg-gray-300"></div>
                  <div className="text-xs text-red-600 bg-red-50 px-2 py-1 rounded font-medium">
                    {currentTrip.duration}
                  </div>
                  <div className="flex-1 h-px bg-gray-300"></div>
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-900">
                  {formatTime(currentTrip.arrivalTime)}
                </div>
                <div className="text-sm text-gray-600">{searchParams.toCity?.name}</div>
              </div>
            </div>

            <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span>{currentTrip.operator.rating}</span>
              </div>
              <span>•</span>
              <span>{currentTrip.availableSeats} seats left</span>
              {currentTrip.isLiveTracked && (
                <>
                  <span>•</span>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-green-600 font-medium">Live Tracking</span>
                  </div>
                </>
              )}
            </div>

            {/* Amenities */}
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Amenities</h4>
              <div className="grid grid-cols-2 gap-3">
                {currentTrip.bus.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    {getAmenityIcon(amenity)}
                    <span className="text-sm text-gray-700">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Boarding Points */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h4 className="font-medium text-gray-900 mb-4">
              Boarding Points {!selectedBoardingPoint && <span className="text-red-500">*</span>}
            </h4>
            <div className="space-y-3">
              {currentTrip.boardingPoints.map((point) => (
                <label key={point.id} className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="boarding"
                    value={point.id}
                    onChange={() => setSelectedBoardingPoint(point)}
                    className="mt-1 text-red-600 focus:ring-red-500"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span className="font-medium text-gray-900">{point.name}</span>
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{point.timing}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{point.landmark}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Dropping Points */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h4 className="font-medium text-gray-900 mb-4">
              Dropping Points {!selectedDroppingPoint && <span className="text-red-500">*</span>}
            </h4>
            <div className="space-y-3">
              {currentTrip.droppingPoints.map((point) => (
                <label key={point.id} className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="dropping"
                    value={point.id}
                    onChange={() => setSelectedDroppingPoint(point)}
                    className="mt-1 text-red-600 focus:ring-red-500"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span className="font-medium text-gray-900">{point.name}</span>
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{point.timing}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{point.landmark}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Seat Map */}
        <div className="lg:col-span-2">
          <SeatMap
            seats={currentTrip.bus.layout.seats}
            selectedSeats={selectedSeats}
            onSeatSelect={handleSeatSelect}
          />

          {/* Continue Button */}
          {selectedSeats.length > 0 && (
            <div className="mt-6 bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-gray-900 mb-1">
                    {selectedSeats.length} seat{selectedSeats.length > 1 ? 's' : ''} selected
                  </div>
                  <div className="text-2xl font-bold text-red-600">
                    {formatCurrency(selectedSeats.reduce((sum, seat) => sum + seat.price, 0))}
                  </div>
                  {(!selectedBoardingPoint || !selectedDroppingPoint) && (
                    <div className="text-sm text-orange-600 mt-2">
                      ⚠️ Please select boarding and dropping points to continue
                    </div>
                  )}
                </div>
                <button
                  onClick={handleContinue}
                  disabled={!selectedBoardingPoint || !selectedDroppingPoint}
                  className={`px-8 py-3 rounded-lg transition-colors font-medium ${
                    selectedBoardingPoint && selectedDroppingPoint
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {selectedBoardingPoint && selectedDroppingPoint ? 'Proceed to Passenger Details' : 'Select Points First'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TripDetails;