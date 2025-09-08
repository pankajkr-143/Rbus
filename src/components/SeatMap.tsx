import React, { useState } from 'react';
import { Seat } from '../types';
import { useAppStore } from '../store';
import { formatCurrency } from '../utils';
import { Info, ArrowLeft } from 'lucide-react';

interface Props {
  seats: Seat[];
  selectedSeats: Seat[];
  onSeatSelect: (seat: Seat) => void;
  maxSelectable?: number;
}

const SeatMap: React.FC<Props> = ({ 
  seats, 
  selectedSeats, 
  onSeatSelect, 
  maxSelectable = 6 
}) => {
  const { setCurrentStep } = useAppStore();
  const [hoveredSeat, setHoveredSeat] = useState<string | null>(null);

  const getSeatColor = (seat: Seat) => {
    if (seat.status === 'BOOKED') return 'bg-gray-300 cursor-not-allowed';
    if (seat.status === 'HELD') return 'bg-yellow-300 cursor-not-allowed';
    if (selectedSeats.some(s => s.id === seat.id)) return 'bg-red-600 text-white';
    if (seat.isLadiesOnly) return 'bg-pink-100 border-pink-300 hover:bg-pink-200';
    return 'bg-white border-gray-300 hover:bg-red-50 hover:border-red-400';
  };

  const canSelectSeat = (seat: Seat) => {
    return seat.status === 'AVAILABLE' && 
           selectedSeats.length < maxSelectable && 
           !selectedSeats.some(s => s.id === seat.id);
  };

  const handleSeatClick = (seat: Seat) => {
    if (seat.status !== 'AVAILABLE') return;
    if (selectedSeats.some(s => s.id === seat.id)) {
      // Deselect seat
      onSeatSelect(seat);
    } else if (selectedSeats.length < maxSelectable) {
      // Select seat
      onSeatSelect(seat);
    }
  };

  const handleBackToDetails = () => {
    setCurrentStep('details');
  };

  // Group seats by deck and row
  const seatsByDeck = seats.reduce((acc, seat) => {
    if (!acc[seat.deck]) acc[seat.deck] = {};
    if (!acc[seat.deck][seat.row]) acc[seat.deck][seat.row] = [];
    acc[seat.deck][seat.row].push(seat);
    return acc;
  }, {} as Record<number, Record<number, Seat[]>>);

  // Get deck names
  const getDeckName = (deckNum: number) => {
    return deckNum === 1 ? 'LOWER BERTH' : 'UPPER BERTH';
  };

  // Get deck seat count
  const getDeckSeatCount = (deckNum: number) => {
    return seats.filter(seat => seat.deck === deckNum).length;
  };

  // Check if seat is a sleeper type
  const isSleeperSeat = (seat: Seat) => {
    return seat.type === 'SLEEPER_LOWER' || seat.type === 'SLEEPER_UPPER';
  };

  // Check if seat is a seater type
  const isSeaterSeat = (seat: Seat) => {
    return seat.type === 'SEATER';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full opacity-5 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-full opacity-5 animate-bounce"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-3 animate-spin"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6 relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={handleBackToDetails}
            className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm border border-purple-300 px-4 py-2 rounded-lg hover:bg-purple-50 hover:border-purple-400 transition-all transform hover:scale-105 shadow-lg text-purple-700 font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Trip Details</span>
          </button>
          
          <div className="flex items-center space-x-2 text-purple-600 hover:text-purple-700 cursor-pointer transform hover:scale-105 transition-transform duration-300">
            <Info className="w-4 h-4" />
            <span className="text-sm font-medium">i Know</span>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-2xl border border-white/50 p-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Select Seats</h3>
          
          {/* Legend */}
          <div className="flex items-center justify-center space-x-8 text-sm mb-8">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-white border-2 border-gray-300 rounded"></div>
              <span className="text-gray-600">Available</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-red-600 rounded"></div>
              <span className="text-gray-600">Selected</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-gray-300 rounded"></div>
              <span className="text-gray-600">Booked</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-pink-100 border-2 border-pink-300 rounded"></div>
              <span className="text-gray-600">Ladies Only</span>
            </div>
          </div>

          {/* Seat Layout Container */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {Object.entries(seatsByDeck).map(([deckNum, deckSeats]) => (
              <div key={deckNum} className="bg-gray-50 rounded-xl p-6 border-2 border-gray-200">
                <h4 className="text-lg font-bold text-gray-800 mb-4 text-center">
                  {getDeckName(parseInt(deckNum))} ({getDeckSeatCount(parseInt(deckNum))})
                </h4>
                
                <div className="relative">
                  {/* Driver/Steering Wheel Area */}
                  <div className="flex justify-center mb-6">
                    <div className="w-12 h-10 bg-gradient-to-r from-gray-400 to-gray-500 rounded-t-lg flex items-center justify-center shadow-lg">
                      <span className="text-lg">🚗</span>
                    </div>
                  </div>

                  {/* Seat Grid */}
                  <div className="space-y-3">
                    {Object.entries(deckSeats)
                      .sort(([a], [b]) => parseInt(a) - parseInt(b))
                      .map(([rowNum, rowSeats]) => (
                      <div key={rowNum} className="flex justify-center space-x-2">
                        {rowSeats
                          .sort((a, b) => a.column - b.column)
                          .map((seat) => (
                          <button
                            key={seat.id}
                            onClick={() => handleSeatClick(seat)}
                            onMouseEnter={() => setHoveredSeat(seat.id)}
                            onMouseLeave={() => setHoveredSeat(null)}
                            disabled={seat.status !== 'AVAILABLE'}
                            className={`
                              relative border-2 rounded-lg flex flex-col items-center justify-center text-xs font-medium transition-all
                              ${getSeatColor(seat)}
                              ${canSelectSeat(seat) ? 'cursor-pointer' : ''}
                              ${hoveredSeat === seat.id ? 'scale-110 z-10 shadow-2xl' : ''}
                              ${isSleeperSeat(seat) ? 'w-16 h-20' : 'w-12 h-12'}
                            `}
                            title={`Seat ${seat.row}${String.fromCharCode(64 + seat.column)} - ${formatCurrency(seat.price)}`}
                          >
                            {/* Seat Icon */}
                            <div className="mb-1">
                              {isSleeperSeat(seat) ? '🛏️' : '💺'}
                            </div>
                            
                            {/* Seat Number */}
                            <div className="font-bold text-xs">
                              {seat.row}{String.fromCharCode(64 + seat.column)}
                            </div>
                            
                            {/* Price */}
                            <div className="text-xs font-medium mt-1">
                              ₹{seat.price}
                            </div>
                            
                            {/* Ladies Only Indicator */}
                            {seat.isLadiesOnly && (
                              <div className="absolute -top-1 -right-1 w-3 h-3 bg-pink-400 rounded-full text-white text-xs flex items-center justify-center">
                                ♀
                              </div>
                            )}
                            
                            {/* Tooltip */}
                            {hoveredSeat === seat.id && (
                              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-gray-900 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap z-20 shadow-xl">
                                <div className="font-bold">Seat {seat.row}{String.fromCharCode(64 + seat.column)}</div>
                                <div className="text-yellow-300 font-medium">{formatCurrency(seat.price)}</div>
                                <div>{seat.position} • {seat.type.replace('_', ' ')}</div>
                                {seat.isLadiesOnly && <div className="text-pink-300">Ladies Only</div>}
                              </div>
                            )}
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Selected seats summary */}
          {selectedSeats.length > 0 && (
            <div className="mt-8 p-6 bg-gradient-to-r from-red-50 to-pink-50 rounded-xl border border-red-200 shadow-lg">
              <h4 className="font-bold text-gray-900 mb-4 text-center text-lg">
                Selected Seats ({selectedSeats.length})
              </h4>
              <div className="flex flex-wrap gap-3 mb-4 justify-center">
                {selectedSeats.map((seat) => (
                  <span
                    key={seat.id}
                    className="bg-gradient-to-r from-red-600 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg transform hover:scale-105 transition-transform duration-300"
                  >
                    {seat.row}{String.fromCharCode(64 + seat.column)} - ₹{seat.price}
                  </span>
                ))}
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">
                  Total: ₹{selectedSeats.reduce((sum, seat) => sum + seat.price, 0)}
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  {selectedSeats.length} seat{selectedSeats.length > 1 ? 's' : ''} selected
                </div>
              </div>
            </div>
          )}

          {/* Continue Button */}
          {selectedSeats.length > 0 && (
            <div className="mt-6 text-center">
              <button
                onClick={() => setCurrentStep('passenger')}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all font-bold text-lg shadow-xl transform hover:scale-105 hover:shadow-2xl"
              >
                Continue with {selectedSeats.length} Seat{selectedSeats.length > 1 ? 's' : ''}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SeatMap;