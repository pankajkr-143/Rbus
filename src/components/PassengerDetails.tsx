import React, { useState } from 'react';
import { useAppStore } from '../store';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, User, Tag } from 'lucide-react';
import { formatCurrency, calculatePrice } from '../utils';
import { Passenger } from '../types';

const passengerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  age: z.number().min(1).max(120, 'Please enter a valid age'),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']),
  aadharNumber: z.string().min(12, 'Aadhaar number must be 12 digits').max(12, 'Aadhaar number must be 12 digits'),
  phoneNumber: z.string().min(10, 'Phone number must be at least 10 digits'),
  address: z.string().min(10, 'Please enter a complete address'),
});

const contactSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  emergencyContact: z.string().min(10, 'Please enter emergency contact number'),
});

type PassengerFormData = z.infer<typeof passengerSchema>;
type ContactFormData = z.infer<typeof contactSchema>;

const PassengerDetails: React.FC = () => {
  const { cart, setCart, setCurrentStep, user } = useAppStore();
  const [activeTab, setActiveTab] = useState<'passengers' | 'contact'>('passengers');
  const [currentPassengerIndex, setCurrentPassengerIndex] = useState(0);
  const [passengers, setPassengers] = useState<Passenger[]>([]);
  const [contactDetails, setContactDetails] = useState<ContactFormData | null>(null);
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);

  const {
    register: registerPassenger,
    handleSubmit: handlePassengerSubmit,
    formState: { errors: passengerErrors },
    reset: resetPassenger,
    watch: watchPassenger,
  } = useForm<PassengerFormData>({
    resolver: zodResolver(passengerSchema),
  });

  const {
    register: registerContact,
    handleSubmit: handleContactSubmit,
    formState: { errors: contactErrors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: user ? {
      email: user.email,
      emergencyContact: user.phone,
    } : undefined,
  });

  if (!cart) return null;

  const handleAddPassenger = (data: PassengerFormData) => {
    const seat = cart.selectedSeats[currentPassengerIndex];
    const passenger: Passenger = {
      id: `passenger-${currentPassengerIndex}`,
      name: data.name,
      age: data.age,
      gender: data.gender,
      seatId: seat.id,
      aadharNumber: data.aadharNumber,
      phoneNumber: data.phoneNumber,
      address: data.address,
    };

    const newPassengers = [...passengers];
    newPassengers[currentPassengerIndex] = passenger;
    setPassengers(newPassengers);

    if (currentPassengerIndex < cart.selectedSeats.length - 1) {
      setCurrentPassengerIndex(currentPassengerIndex + 1);
      resetPassenger();
    } else {
      setActiveTab('contact');
    }
  };

  const handleContactSubmitForm = (data: ContactFormData) => {
    setContactDetails(data);
    
    // Update cart with passengers and continue to payment
    const updatedCart = {
      ...cart,
      passengers,
      contactDetails: data,
      priceBreakdown: calculatePrice(cart.selectedSeats, cart.addOns, appliedCoupon?.discount || 0)
    };
    
    setCart(updatedCart);
    setCurrentStep('payment');
  };

  const applyCoupon = () => {
    // Mock coupon validation
    const validCoupons = {
      'FIRST150': 150,
      'WEEKEND20': Math.floor(cart.priceBreakdown.baseFare * 0.2),
      'SAVE50': 50,
    };

    const discount = validCoupons[couponCode as keyof typeof validCoupons];
    if (discount) {
      setAppliedCoupon({ code: couponCode, discount });
      const updatedBreakdown = calculatePrice(cart.selectedSeats, cart.addOns, discount);
      setCart({ ...cart, priceBreakdown: updatedBreakdown });
    }
  };

  const currentSeat = cart.selectedSeats[currentPassengerIndex];

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <button
        onClick={() => setCurrentStep('details')}
        className="flex items-center space-x-2 text-red-600 hover:text-red-700 mb-6 font-medium"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to seat selection</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          {/* Tab Navigation */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
            <div className="border-b border-gray-200">
              <nav className="-mb-px flex">
                <button
                  onClick={() => setActiveTab('passengers')}
                  className={`px-6 py-4 text-sm font-medium border-b-2 ${
                    activeTab === 'passengers'
                      ? 'border-red-500 text-red-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Passenger Details ({passengers.length}/{cart.selectedSeats.length})
                </button>
                <button
                  onClick={() => setActiveTab('contact')}
                  disabled={passengers.length !== cart.selectedSeats.length}
                  className={`px-6 py-4 text-sm font-medium border-b-2 ${
                    activeTab === 'contact'
                      ? 'border-red-500 text-red-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 disabled:text-gray-300'
                  }`}
                >
                  Contact Details
                </button>
              </nav>
            </div>

            <div className="p-6">
              {activeTab === 'passengers' && (
                <div>
                  {currentSeat && (
                    <div className="mb-6 p-4 bg-red-50 rounded-lg border border-red-200">
                      <h3 className="font-medium text-gray-900 mb-2">
                        Passenger {currentPassengerIndex + 1} - Seat {currentSeat.row}{String.fromCharCode(64 + currentSeat.column)}
                      </h3>
                      <div className="text-sm text-gray-600">
                        {currentSeat.type.replace('_', ' ')} • {currentSeat.position} • {formatCurrency(currentSeat.price)}
                        {currentSeat.isLadiesOnly && (
                          <span className="ml-2 text-pink-600 font-medium">Ladies Only</span>
                        )}
                      </div>
                    </div>
                  )}

                  <form onSubmit={handlePassengerSubmit(handleAddPassenger)} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          {...registerPassenger('name')}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                          placeholder="Enter full name as per ID"
                        />
                        {passengerErrors.name && (
                          <p className="text-red-500 text-sm mt-1">{passengerErrors.name.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Age *
                        </label>
                        <input
                          {...registerPassenger('age', { valueAsNumber: true })}
                          type="number"
                          min="1"
                          max="120"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                          placeholder="Age"
                        />
                        {passengerErrors.age && (
                          <p className="text-red-500 text-sm mt-1">{passengerErrors.age.message}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Gender *
                      </label>
                      <div className="flex space-x-4">
                        {['MALE', 'FEMALE', 'OTHER'].map((gender) => (
                          <label key={gender} className="flex items-center">
                            <input
                              {...registerPassenger('gender')}
                              type="radio"
                              value={gender}
                              className="text-red-600 focus:ring-red-500"
                            />
                            <span className="ml-2 text-sm text-gray-700 capitalize">
                              {gender.toLowerCase()}
                            </span>
                          </label>
                        ))}
                      </div>
                      {passengerErrors.gender && (
                        <p className="text-red-500 text-sm mt-1">{passengerErrors.gender.message}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Aadhaar Number *
                        </label>
                        <input
                          {...registerPassenger('aadharNumber')}
                          type="text"
                          maxLength={12}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                          placeholder="12-digit Aadhaar number"
                        />
                        {passengerErrors.aadharNumber && (
                          <p className="text-red-500 text-sm mt-1">{passengerErrors.aadharNumber.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number *
                        </label>
                        <input
                          {...registerPassenger('phoneNumber')}
                          type="tel"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                          placeholder="+91 98765 43210"
                        />
                        {passengerErrors.phoneNumber && (
                          <p className="text-red-500 text-sm mt-1">{passengerErrors.phoneNumber.message}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Complete Address *
                      </label>
                      <textarea
                        {...registerPassenger('address')}
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                        placeholder="Enter complete address with city, state, pincode"
                      />
                      {passengerErrors.address && (
                        <p className="text-red-500 text-sm mt-1">{passengerErrors.address.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors font-medium"
                    >
                      {currentPassengerIndex < cart.selectedSeats.length - 1 
                        ? 'Add Next Passenger' 
                        : 'Continue to Contact Details'
                      }
                    </button>
                  </form>

                  {/* Progress indicator */}
                  <div className="mt-6">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Progress</span>
                      <span>{currentPassengerIndex + 1} of {cart.selectedSeats.length}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-red-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${((currentPassengerIndex + 1) / cart.selectedSeats.length) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'contact' && (
                <form onSubmit={handleContactSubmit(handleContactSubmitForm)} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        {...registerContact('email')}
                        type="email"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                        placeholder="your@email.com"
                      />
                      {contactErrors.email && (
                        <p className="text-red-500 text-sm mt-1">{contactErrors.email.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Emergency Contact *
                      </label>
                      <input
                        {...registerContact('emergencyContact')}
                        type="tel"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                        placeholder="+91 98765 43210"
                      />
                      {contactErrors.emergencyContact && (
                        <p className="text-red-500 text-sm mt-1">{contactErrors.emergencyContact.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-2">Important Notes</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Carry original ID proof during travel</li>
                      <li>• Arrive at boarding point 15 minutes early</li>
                      <li>• Keep your ticket and ID ready for verification</li>
                    </ul>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors font-medium"
                  >
                    Proceed to Payment
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Price Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24 border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-4">Booking Summary</h3>
            
            {/* Seats */}
            <div className="mb-4">
              <h4 className="font-medium text-gray-700 mb-2">Selected Seats</h4>
              <div className="space-y-2">
                {cart.selectedSeats.map((seat, index) => (
                  <div key={seat.id} className="flex justify-between text-sm">
                    <span>
                      Seat {seat.row}{String.fromCharCode(64 + seat.column)}
                      {passengers[index] && ` - ${passengers[index].name}`}
                    </span>
                    <span>{formatCurrency(seat.price)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Coupon */}
            <div className="mb-4">
              <h4 className="font-medium text-gray-700 mb-2">Promo Code</h4>
              <div className="flex space-x-2">
                <input
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all text-sm"
                  placeholder="Enter code"
                />
                <button
                  onClick={applyCoupon}
                  disabled={!couponCode || !!appliedCoupon}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 disabled:bg-gray-400 transition-colors text-sm font-medium"
                >
                  Apply
                </button>
              </div>
              {appliedCoupon && (
                <div className="mt-2 text-sm text-green-600 flex items-center space-x-1">
                  <Tag className="w-4 h-4" />
                  <span>Coupon {appliedCoupon.code} applied! Saved {formatCurrency(appliedCoupon.discount)}</span>
                </div>
              )}
            </div>

            {/* Price Breakdown */}
            <div className="border-t border-gray-200 pt-4">
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span>Base Fare</span>
                  <span>{formatCurrency(cart.priceBreakdown.baseFare)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Taxes & Fees</span>
                  <span>{formatCurrency(cart.priceBreakdown.taxes + cart.priceBreakdown.platformFee)}</span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Discount</span>
                    <span>-{formatCurrency(cart.priceBreakdown.discount)}</span>
                  </div>
                )}
              </div>
              <div className="flex justify-between font-semibold text-lg pt-2 border-t border-gray-200">
                <span>Total</span>
                <span>{formatCurrency(cart.priceBreakdown.total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PassengerDetails;