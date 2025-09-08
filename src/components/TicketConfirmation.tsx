import React from 'react';
import { useAppStore } from '../store';
import { CheckCircle, Download, Share, Calendar, MapPin, User, Phone, QrCode, Mail, Bus } from 'lucide-react';
import { formatDate, formatTime, formatCurrency } from '../utils';

const TicketConfirmation: React.FC = () => {
  const { userBookings, currentTrip, searchParams, setCurrentStep, setCart } = useAppStore();
  
  const latestBooking = userBookings[0];

  if (!latestBooking || !currentTrip) return null;

  const handleNewSearch = () => {
    setCart(null);
    setCurrentStep('search');
  };

  const handleDownloadTicket = () => {
    // Create a simple text version of the ticket
    const ticketContent = `
Rishabh Travels E-Ticket
================
PNR: ${latestBooking.pnr}
Journey: ${searchParams.fromCity?.name} → ${searchParams.toCity?.name}
Date: ${formatDate(new Date(latestBooking.travelDate), 'dd MMM yyyy')}
Departure: ${formatTime(currentTrip.departureTime)}
Arrival: ${formatTime(currentTrip.arrivalTime)}
Operator: ${currentTrip.operator.name}
Bus: ${currentTrip.bus.name}

Passengers:
${latestBooking.passengers.map((p, i) => {
  const seat = latestBooking.seats[i];
  return `${i + 1}. ${p.name} (${p.age}yrs, ${p.gender}) - Seat ${seat.row}${String.fromCharCode(64 + seat.column)}`;
}).join('\n')}

Boarding: ${latestBooking.boardingPoint.name}
Dropping: ${latestBooking.droppingPoint.name}
Boarding OTP: ${latestBooking.boardingOtp}

Total Paid: ${formatCurrency(latestBooking.priceBreakdown.total)}
    `;

    const blob = new Blob([ticketContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Rishabh Travels-Ticket-${latestBooking.pnr}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Success Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
        <p className="text-gray-600 text-lg">
          Your ticket has been booked successfully. Save this ticket for your journey.
        </p>
      </div>

      {/* Ticket */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden mb-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-6">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-semibold mb-1">Rishabh Travels E-Ticket</h2>
              <p className="text-red-100 text-lg">PNR: {latestBooking.pnr}</p>
              <p className="text-red-100 text-sm">Booking ID: {latestBooking.id}</p>
              <p className="text-red-100 text-sm">Booked on: {formatDate(new Date(latestBooking.createdAt), 'dd MMM yyyy, h:mm a')}</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-red-100">Total Paid</div>
              <div className="text-3xl font-bold">{formatCurrency(latestBooking.priceBreakdown.total)}</div>
              <div className="text-sm text-red-100 mt-1">Status: Confirmed</div>
            </div>
          </div>
        </div>

        {/* Journey Details */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <h3 className="font-medium text-gray-900 mb-3 flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-red-600" />
                <span>Journey</span>
              </h3>
              <div className="space-y-2">
                <div className="text-lg font-semibold text-gray-900">
                  {searchParams.fromCity?.name} → {searchParams.toCity?.name}
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">
                    {formatDate(new Date(latestBooking.travelDate), 'EEEE, dd MMM yyyy')}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-medium text-gray-900 mb-3">Journey Time</h3>
              <div className="space-y-2">
                <div className="text-sm">
                  <span className="text-gray-600">Departure: </span>
                  <span className="font-medium text-lg">{formatTime(currentTrip.departureTime)}</span>
                </div>
                <div className="text-sm">
                  <span className="text-gray-600">Arrival: </span>
                  <span className="font-medium text-lg">{formatTime(currentTrip.arrivalTime)}</span>
                </div>
                <div className="text-sm text-red-600 font-medium">
                  Duration: {currentTrip.duration}
                </div>
                <div className="text-sm text-gray-600">
                  Travel Date: {formatDate(new Date(latestBooking.travelDate), 'dd MMM yyyy')}
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-medium text-gray-900 mb-3">Bus Details</h3>
              <div className="space-y-2">
                <div className="text-sm font-medium">{currentTrip.operator.name}</div>
                <div className="text-sm text-gray-600">{currentTrip.bus.name}</div>
                <div className="text-sm text-gray-600">Bus Type: {currentTrip.bus.type} {currentTrip.bus.category.replace('_', ' ')}</div>
                <div className="text-sm text-gray-600">Brand: {currentTrip.bus.brand}</div>
                <div className="flex items-center space-x-1">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={`text-xs ${i < Math.floor(currentTrip.operator.rating) ? 'text-yellow-400' : 'text-gray-300'}`}>
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-gray-600">{currentTrip.operator.rating}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Passengers and Seats */}
          <div className="mb-6">
            <h3 className="font-medium text-gray-900 mb-4 flex items-center space-x-2">
              <User className="w-5 h-5 text-red-600" />
              <span>Passenger Details</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {latestBooking.passengers.map((passenger, index) => {
                const seat = latestBooking.seats[index];
                return (
                  <div key={passenger.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="font-semibold text-gray-900">{passenger.name}</div>
                        <div className="text-sm text-gray-600">
                          {passenger.age} years, {passenger.gender.toLowerCase()}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-red-600">
                          Seat {seat.row}{String.fromCharCode(64 + seat.column)}
                        </div>
                        <div className="text-xs text-gray-500">{seat.type.replace('_', ' ')}</div>
                      </div>
                    </div>
                    <div className="text-xs text-gray-600 space-y-1">
                      <div>📱 {passenger.phoneNumber}</div>
                      <div>🆔 Aadhaar: {passenger.aadharNumber}</div>
                      <div>🏠 {passenger.address}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Boarding & Dropping Points */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <h4 className="font-medium text-gray-900 mb-2">Boarding Point</h4>
              <div className="space-y-1">
                <div className="font-medium text-green-800">{latestBooking.boardingPoint.name}</div>
                <div className="text-sm text-gray-600">{latestBooking.boardingPoint.landmark}</div>
                <div className="text-sm text-gray-600">{latestBooking.boardingPoint.address}</div>
                <div className="text-sm font-medium text-green-700">
                  Reporting Time: {latestBooking.boardingPoint.timing}
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-red-50 rounded-lg border border-red-200">
              <h4 className="font-medium text-gray-900 mb-2">Dropping Point</h4>
              <div className="space-y-1">
                <div className="font-medium text-red-800">{latestBooking.droppingPoint.name}</div>
                <div className="text-sm text-gray-600">{latestBooking.droppingPoint.landmark}</div>
                <div className="text-sm text-gray-600">{latestBooking.droppingPoint.address}</div>
                <div className="text-sm font-medium text-red-700">
                  Expected Arrival: {latestBooking.droppingPoint.timing}
                </div>
              </div>
            </div>
          </div>

          {/* Boarding Information */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-6">
            <h3 className="font-medium text-gray-900 mb-4">🎫 Boarding Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="text-sm text-gray-600 mb-1">Boarding OTP</div>
                <div className="text-3xl font-mono font-bold text-gray-900 bg-white p-3 rounded-lg border-2 border-dashed border-yellow-400">
                  {latestBooking.boardingOtp}
                </div>
                <p className="text-xs text-gray-600 mt-2">Show this OTP to the conductor</p>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">QR Code</div>
                <div className="w-24 h-24 bg-white rounded-lg border-2 border-dashed border-yellow-400 flex items-center justify-center">
                  <QrCode className="w-12 h-12 text-gray-600" />
                </div>
                <p className="text-xs text-gray-600 mt-2">Scan for quick boarding</p>
              </div>
            </div>
            <div className="mt-4 p-3 bg-yellow-100 rounded-lg">
              <p className="text-sm text-yellow-800 font-medium">
                📱 Important: Show this OTP/QR code to the bus conductor while boarding. 
                Arrive at boarding point 15 minutes before departure time.
              </p>
            </div>
          </div>

          {/* Contact Information */}
          {latestBooking.contactDetails && (
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h3 className="font-medium text-gray-900 mb-3">Contact Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">Email:</span>
                  <span className="font-medium">{latestBooking.contactDetails.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">Emergency:</span>
                  <span className="font-medium">{latestBooking.contactDetails.emergencyContact}</span>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={handleDownloadTicket}
              className="flex items-center justify-center space-x-2 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors font-medium"
            >
              <Download className="w-5 h-5" />
              <span>Download Ticket</span>
            </button>
            <button className="flex items-center justify-center space-x-2 bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors font-medium">
              <Share className="w-5 h-5" />
              <span>Share Ticket</span>
            </button>
            <button
              onClick={handleNewSearch}
              className="flex items-center justify-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
            >
              <span>Book Another Trip</span>
            </button>
          </div>
        </div>

        {/* Price Summary */}
        <div className="bg-gray-50 rounded-lg p-4 mt-6">
          <h3 className="font-semibold text-gray-900 mb-4">Payment Summary</h3>
          
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm">
              <span>Base Fare</span>
              <span>{formatCurrency(latestBooking.priceBreakdown.baseFare)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Platform Fee</span>
              <span>{formatCurrency(latestBooking.priceBreakdown.platformFee)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Taxes (GST)</span>
              <span>{formatCurrency(latestBooking.priceBreakdown.taxes)}</span>
            </div>
            {latestBooking.priceBreakdown.discount > 0 && (
              <div className="flex justify-between text-sm text-green-600">
                <span>Discount</span>
                <span>-{formatCurrency(latestBooking.priceBreakdown.discount)}</span>
              </div>
            )}
          </div>
          
          <div className="flex justify-between font-bold text-lg pt-3 border-t border-gray-300">
            <span>Total Paid</span>
            <span className="text-green-600">{formatCurrency(latestBooking.priceBreakdown.total)}</span>
          </div>
          
          {/* Payment Method */}
          <div className="mt-4 pt-3 border-t border-gray-300">
            <div className="flex justify-between text-sm">
              <span>Payment Method</span>
              <span className="font-medium">UPI / Card / Net Banking</span>
            </div>
            <div className="flex justify-between text-sm mt-1">
              <span>Transaction ID</span>
              <span className="font-mono text-xs">TXN{latestBooking.id.substring(0, 8).toUpperCase()}</span>
            </div>
            <div className="flex justify-between text-sm mt-1">
              <span>Payment Status</span>
              <span className="text-green-600 font-medium">✓ Successful</span>
            </div>
          </div>
        </div>

        {/* Policies */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-red-50 rounded-lg border border-red-200">
            <h4 className="font-medium text-gray-900 mb-2">Cancellation Policy</h4>
            <p className="text-sm text-gray-600">{currentTrip.cancellationPolicy}</p>
          </div>
          <div className="p-4 bg-red-50 rounded-lg border border-red-200">
            <h4 className="font-medium text-gray-900 mb-2">Reschedule Policy</h4>
            <p className="text-sm text-gray-600">{currentTrip.reschedulePolicy}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketConfirmation;