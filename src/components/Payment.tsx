import React, { useState } from 'react';
import { useAppStore } from '../store';
import { ArrowLeft, CreditCard, Smartphone, Building, Wallet, Lock, Clock, CheckCircle, QrCode, Camera } from 'lucide-react';
import { formatCurrency, generatePNR, generateOTP } from '../utils';
import { Booking } from '../types';

const Payment: React.FC = () => {
  const { cart, setCurrentStep, addBooking, currentTrip, searchParams, user } = useAppStore();
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(9 * 60 + 45); // 9:45 minutes
  const [upiId, setUpiId] = useState('paytmqrm98t183uyf@paytm');
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [isAutoPayment, setIsAutoPayment] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'processing' | 'success' | 'failed'>('pending');
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });

  // Payment Gateway Configuration
  const paymentConfig = {
    apiToken: 'f87c76-358448-d896b3-eb0b4a-091013',
    secretKey: 'urNAlolCre',
    transactionUrl: 'https://payme.sharmaucl.xyz/order/process',
    statusUrl: 'https://payme.sharmaucl.xyz/order/status',
    testUrl: 'https://payme.sharmaucl.xyz/stage/process'
  };

  const paymentMethods = [
    { id: 'upi', name: 'UPI', icon: <Smartphone className="w-5 h-5" />, popular: true },
    { id: 'card', name: 'Credit/Debit Card', icon: <CreditCard className="w-5 h-5" />, popular: true },
    { id: 'netbanking', name: 'Net Banking', icon: <Building className="w-5 h-5" />, popular: false },
    { id: 'wallet', name: 'Wallet', icon: <Wallet className="w-5 h-5" />, popular: false },
  ];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 0) {
          clearInterval(timer);
          setCurrentStep('search');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [setCurrentStep]);

  // Auto-payment effect
  React.useEffect(() => {
    if (isAutoPayment && !isProcessing && paymentStatus === 'pending') {
      // Auto-trigger payment after 2 seconds
      const autoPaymentTimer = setTimeout(() => {
        handlePayment();
      }, 2000);

      return () => clearTimeout(autoPaymentTimer);
    }
  }, [isAutoPayment, isProcessing, paymentStatus]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePayment = async () => {
    if (!cart || !currentTrip) return;

    setIsProcessing(true);
    setPaymentStatus('processing');

    try {
      // Prepare payment data for the gateway
      const paymentData = {
        amount: cart.priceBreakdown.total * 100, // Convert to paise
        currency: 'INR',
        order_id: `ORDER_${generatePNR()}`,
        customer_name: cart.passengers[0]?.name || 'Guest',
        customer_email: cart.contactDetails?.email || 'guest@example.com',
        customer_phone: cart.passengers[0]?.phoneNumber || '',
        payment_method: selectedPaymentMethod,
        upi_id: selectedPaymentMethod === 'upi' ? upiId : undefined,
        card_number: selectedPaymentMethod === 'card' ? cardDetails.number : undefined,
        card_expiry: selectedPaymentMethod === 'card' ? cardDetails.expiry : undefined,
        card_cvv: selectedPaymentMethod === 'card' ? cardDetails.cvv : undefined,
        card_holder: selectedPaymentMethod === 'card' ? cardDetails.name : undefined,
        api_token: paymentConfig.apiToken,
        secret_key: paymentConfig.secretKey,
        callback_url: `${window.location.origin}/payment/callback`,
        return_url: `${window.location.origin}/payment/success`
      };

      console.log('Initiating payment with gateway:', paymentData);

      // Make API call to payment gateway
      const response = await fetch(paymentConfig.transactionUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${paymentConfig.apiToken}`,
          'X-Secret-Key': paymentConfig.secretKey
        },
        body: JSON.stringify(paymentData)
      });

      if (!response.ok) {
        throw new Error(`Payment gateway error: ${response.status}`);
      }

      const paymentResult = await response.json();
      console.log('Payment gateway response:', paymentResult);

      if (paymentResult.status === 'success' || paymentResult.status === 'completed') {
        setPaymentStatus('success');
        setPaymentSuccess(true);
        
        // Wait a moment to show success, then create booking
        setTimeout(async () => {
          // Create booking
          const booking: Booking = {
            id: generatePNR(),
            pnr: generatePNR(),
            userId: user?.id || 'guest',
            tripId: currentTrip.id,
            status: 'CONFIRMED',
            passengers: cart.passengers,
            seats: cart.selectedSeats,
            boardingPoint: cart.boardingPoint,
            droppingPoint: cart.droppingPoint,
            priceBreakdown: cart.priceBreakdown,
            boardingOtp: generateOTP(),
            qrCode: `booking:${generatePNR()}`,
            createdAt: new Date().toISOString(),
            travelDate: searchParams.departureDate.toISOString(),
            contactDetails: cart.contactDetails,
            transactionId: paymentResult.transaction_id || `TXN_${generatePNR()}`,
            paymentMethod: selectedPaymentMethod
          };

          addBooking(booking);
          setCurrentStep('ticket');
          setIsProcessing(false);
          setPaymentSuccess(false);
          setPaymentStatus('pending');
        }, 1500);
      } else {
        throw new Error(paymentResult.message || 'Payment failed');
      }

    } catch (error) {
      console.error('Payment error:', error);
      setPaymentStatus('failed');
      setIsProcessing(false);
      
      // Show error message
      alert(`Payment failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  if (!cart) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <button
        onClick={() => setCurrentStep('passenger')}
        className="flex items-center space-x-2 text-red-600 hover:text-red-700 mb-6 font-medium"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to passenger details</span>
      </button>

      {/* Payment Timer */}
      <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
        <div className="flex items-center space-x-2">
          <Clock className="w-5 h-5 text-orange-600" />
          <span className="font-medium text-orange-800">
            Complete payment in {formatTime(timeRemaining)}
          </span>
        </div>
        <p className="text-sm text-orange-700 mt-1">
          Your seats are on hold. Payment timer will expire soon.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Payment Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Secure Payment Gateway</h2>

            {!paymentSuccess ? (
              <>
                {/* Payment Methods */}
                <div className="mb-6">
                  <h3 className="font-medium text-gray-900 mb-4">Choose Payment Method</h3>
                  <div className="space-y-3">
                    {paymentMethods.map((method) => (
                      <label
                        key={method.id}
                        className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                          selectedPaymentMethod === method.id
                            ? 'border-red-500 bg-red-50'
                            : 'border-gray-200 hover:border-red-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={method.id}
                          checked={selectedPaymentMethod === method.id}
                          onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                          className="sr-only"
                        />
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg ${
                            selectedPaymentMethod === method.id ? 'bg-red-100' : 'bg-gray-100'
                          }`}>
                            {method.icon}
                          </div>
                          <span className="font-medium text-gray-900">{method.name}</span>
                          {method.popular && (
                            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                              Popular
                            </span>
                          )}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Payment Form */}
                <div className="mb-6">
                  {selectedPaymentMethod === 'upi' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          UPI ID
                        </label>
                        <input
                          type="text"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                          placeholder="yourname@upi"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          Demo UPI ID pre-filled for testing
                        </p>
                      </div>
                      
                      {/* QR Code Scanner */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Payment QR Code
                        </label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                          {!showQRScanner ? (
                            <div>
                              <QrCode className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                              <p className="text-sm text-gray-600 mb-4">
                                Scan QR code to pay {formatCurrency(cart.priceBreakdown.total)}
                              </p>
                              <button
                                onClick={() => setShowQRScanner(true)}
                                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2 mx-auto"
                              >
                                <Camera className="w-4 h-4" />
                                <span>Scan QR Code</span>
                              </button>
                            </div>
                          ) : (
                            <div>
                              <div className="w-48 h-48 bg-gray-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                                <div className="text-center">
                                  <div className="w-32 h-32 bg-white border-2 border-red-500 rounded-lg mx-auto mb-2 flex items-center justify-center">
                                    <QrCode className="w-16 h-16 text-red-600" />
                                  </div>
                                  <p className="text-xs text-gray-600 mb-2">UPI QR Code</p>
                                  <p className="text-xs text-gray-500 mb-3">Amount: {formatCurrency(cart.priceBreakdown.total)}</p>
                                  <p className="text-xs text-gray-500 mb-3">UPI ID: {upiId}</p>
                                  <div className="space-y-2">
                                    <button
                                      onClick={() => {
                                        // Simulate QR scan success
                                        setShowQRScanner(false);
                                        handlePayment();
                                      }}
                                      className="bg-green-600 text-white px-3 py-1 rounded text-xs hover:bg-green-700"
                                    >
                                      Simulate Scan Success
                                    </button>
                                    <button
                                      onClick={() => setShowQRScanner(false)}
                                      className="text-red-600 hover:text-red-700 text-xs block mx-auto"
                                    >
                                      Close Scanner
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedPaymentMethod === 'card' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Cardholder Name
                        </label>
                        <input
                          type="text"
                          value={cardDetails.name}
                          onChange={(e) => setCardDetails(prev => ({ ...prev, name: e.target.value }))}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                          placeholder="Name as on card"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Card Number
                        </label>
                        <input
                          type="text"
                          value={cardDetails.number}
                          onChange={(e) => setCardDetails(prev => ({ ...prev, number: e.target.value }))}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                          placeholder="1234 5678 9012 3456"
                          maxLength={19}
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          Demo: Use 4111 1111 1111 1111 for testing
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Expiry Date
                          </label>
                          <input
                            type="text"
                            value={cardDetails.expiry}
                            onChange={(e) => setCardDetails(prev => ({ ...prev, expiry: e.target.value }))}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                            placeholder="MM/YY"
                            maxLength={5}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            CVV
                          </label>
                          <input
                            type="password"
                            value={cardDetails.cvv}
                            onChange={(e) => setCardDetails(prev => ({ ...prev, cvv: e.target.value }))}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                            placeholder="123"
                            maxLength={4}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedPaymentMethod === 'netbanking' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Select Bank
                      </label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all">
                        <option value="">Choose your bank</option>
                        <option value="sbi">State Bank of India</option>
                        <option value="hdfc">HDFC Bank</option>
                        <option value="icici">ICICI Bank</option>
                        <option value="axis">Axis Bank</option>
                        <option value="kotak">Kotak Mahindra Bank</option>
                        <option value="pnb">Punjab National Bank</option>
                      </select>
                    </div>
                  )}

                  {selectedPaymentMethod === 'wallet' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Select Wallet
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {['Paytm', 'PhonePe', 'Google Pay', 'Amazon Pay'].map((wallet) => (
                          <button
                            key={wallet}
                            className="p-4 border border-gray-200 rounded-lg hover:border-red-300 hover:bg-red-50 transition-colors text-center"
                          >
                            <div className="font-medium text-gray-900">{wallet}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Auto Payment Option */}
                <div className="mb-6 p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-green-800 mb-1">🚀 Quick Payment</h4>
                      <p className="text-sm text-green-700">
                        Enable auto-payment for instant processing
                      </p>
                    </div>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={isAutoPayment}
                        onChange={(e) => setIsAutoPayment(e.target.checked)}
                        className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                      />
                      <span className="ml-2 text-sm text-green-700">Auto Pay</span>
                    </label>
                  </div>
                </div>

                {/* Payment Gateway Info */}
                <div className="mb-6 p-4 bg-red-50 rounded-lg border border-red-200">
                  <h4 className="font-medium text-red-800 mb-2">🔗 Payment Gateway Integration</h4>
                  <div className="text-sm text-red-700 space-y-1">
                    <div>API Token: {paymentConfig.apiToken}</div>
                    <div>Secret Key: {paymentConfig.secretKey}</div>
                    <div>Gateway: payme.sharmaucl.xyz</div>
                    <div>UPI ID: {upiId}</div>
                    <div className="text-xs text-red-600 mt-2">
                      Real payment gateway integration with secure processing.
                    </div>
                  </div>
                </div>

                {/* Security Info */}
                <div className="mb-6 p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center space-x-2">
                    <Lock className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-medium text-green-800">
                      Your payment is secured with 256-bit SSL encryption
                    </span>
                  </div>
                </div>

                {/* Payment Buttons */}
                <div className="space-y-3">
                  {isAutoPayment && (
                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center justify-center space-x-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-green-600"></div>
                        <span className="text-green-700 font-medium">Auto-payment will start in 2 seconds...</span>
                      </div>
                    </div>
                  )}
                  
                  <button
                    onClick={handlePayment}
                    disabled={isProcessing || isAutoPayment}
                    className={`w-full py-4 rounded-lg transition-colors font-medium text-lg ${
                      isProcessing || isAutoPayment
                        ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                        : 'bg-red-600 text-white hover:bg-red-700'
                    }`}
                  >
                    {isProcessing ? (
                      <div className="flex items-center justify-center space-x-2">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>Processing Payment...</span>
                      </div>
                    ) : isAutoPayment ? (
                      <div className="flex items-center justify-center space-x-2">
                        <span>Auto-payment Enabled</span>
                      </div>
                    ) : (
                      `Pay ${formatCurrency(cart.priceBreakdown.total)}`
                    )}
                  </button>

                  {!isAutoPayment && (
                    <button
                      onClick={() => setIsAutoPayment(true)}
                      disabled={isProcessing}
                      className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:bg-green-400 transition-colors font-medium"
                    >
                      🚀 Quick Pay (Auto)
                    </button>
                  )}
                </div>
              </>
            ) : (
              /* Payment Success */
              <div className="text-center py-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Payment Successful!</h3>
                <p className="text-gray-600 mb-4">
                  Your payment of {formatCurrency(cart.priceBreakdown.total)} has been processed successfully.
                </p>
                <div className="flex items-center justify-center space-x-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-red-600"></div>
                  <span className="text-gray-600">Generating your ticket...</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Payment Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24 border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-4">Payment Summary</h3>

            {/* Trip Details */}
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-3">Journey Details</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Route:</span>
                  <span className="font-medium">{searchParams.fromCity?.name} → {searchParams.toCity?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium">{searchParams.departureDate.toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Departure:</span>
                  <span className="font-medium">{currentTrip?.departureTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Operator:</span>
                  <span className="font-medium">{currentTrip?.operator.name}</span>
                </div>
              </div>
            </div>

            {/* Passenger Details */}
            <div className="mb-6">
              <h4 className="font-medium text-gray-900 mb-3">Passengers</h4>
              <div className="space-y-3">
                {cart.passengers.map((passenger, index) => {
                  const seat = cart.selectedSeats[index];
                  return (
                    <div key={passenger.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900">{passenger.name}</div>
                        <div className="text-sm text-gray-600">
                          {passenger.age} years • Seat {seat.row}{String.fromCharCode(64 + seat.column)}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-gray-900">{formatCurrency(seat.price)}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="border-t border-gray-200 pt-4">
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span>Base Fare ({cart.selectedSeats.length} seat{cart.selectedSeats.length > 1 ? 's' : ''})</span>
                  <span>{formatCurrency(cart.priceBreakdown.baseFare)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Platform Fee</span>
                  <span>{formatCurrency(cart.priceBreakdown.platformFee)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Taxes (GST)</span>
                  <span>{formatCurrency(cart.priceBreakdown.taxes)}</span>
                </div>
                {cart.priceBreakdown.discount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Discount Applied</span>
                    <span>-{formatCurrency(cart.priceBreakdown.discount)}</span>
                  </div>
                )}
              </div>
              <div className="flex justify-between font-semibold text-lg pt-2 border-t border-gray-200">
                <span>Total Amount</span>
                <span className="text-red-600">{formatCurrency(cart.priceBreakdown.total)}</span>
              </div>
            </div>

            {/* Payment Gateway Info */}
            <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <h4 className="font-medium text-yellow-800 mb-2">Payment Gateway Details</h4>
              <div className="text-xs text-yellow-700 space-y-1">
                <div>• UPI ID: {upiId}</div>
                <div>• API Token: {paymentConfig.apiToken}</div>
                <div>• Secret Key: {paymentConfig.secretKey}</div>
                <div>• Gateway: payme.sharmaucl.xyz</div>
                <div>• Test Card: 4111 1111 1111 1111</div>
                <div>• CVV: Any 3 digits</div>
                <div>• Expiry: Any future date</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;