// Demo payment gateway utilities
export interface PaymentGatewayConfig {
  apiToken: string;
  secretKey: string;
  transactionUrl: string;
  statusUrl: string;
  testUrl: string;
}

export const demoPaymentConfig: PaymentGatewayConfig = {
  apiToken: 'f87c76-358448-d896b3-eb0b4a-091013',
  secretKey: 'urNAfoCre',
  transactionUrl: 'payme.sharmauci.xyz/order/process',
  statusUrl: 'payme.sharmauci.xyz/order/status',
  testUrl: 'payme.sharmauci.xyz/stage/process'
};

export interface PaymentRequest {
  amount: number;
  currency: string;
  orderId: string;
  customerEmail: string;
  customerPhone: string;
  description: string;
  returnUrl: string;
  cancelUrl: string;
}

export const createPaymentRequest = (
  amount: number,
  orderId: string,
  customerEmail: string,
  customerPhone: string
): PaymentRequest => {
  return {
    amount,
    currency: 'INR',
    orderId,
    customerEmail,
    customerPhone,
    description: `BusBook ticket booking - ${orderId}`,
    returnUrl: `${window.location.origin}/payment/success`,
    cancelUrl: `${window.location.origin}/payment/cancel`
  };
};

export const processPayment = async (
  paymentRequest: PaymentRequest,
  paymentMethod: string,
  paymentDetails: any
): Promise<{ success: boolean; transactionId?: string; error?: string }> => {
  try {
    // Simulate API call to demo payment gateway
    const response = await fetch(`https://${demoPaymentConfig.transactionUrl}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${demoPaymentConfig.apiToken}`,
        'X-Secret-Key': demoPaymentConfig.secretKey
      },
      body: JSON.stringify({
        ...paymentRequest,
        paymentMethod,
        paymentDetails
      })
    });

    // Since this is a demo, we'll simulate success after a delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    return {
      success: true,
      transactionId: `TXN${Date.now()}`
    };
  } catch (error) {
    console.error('Payment processing error:', error);
    return {
      success: false,
      error: 'Payment processing failed. Please try again.'
    };
  }
};

export const validateUPI = (upiId: string): boolean => {
  const upiRegex = /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/;
  return upiRegex.test(upiId);
};

export const validateCard = (cardNumber: string): boolean => {
  // Remove spaces and check if it's a valid card number format
  const cleaned = cardNumber.replace(/\s/g, '');
  return /^\d{13,19}$/.test(cleaned);
};

export const formatCardNumber = (value: string): string => {
  // Remove all non-digit characters
  const cleaned = value.replace(/\D/g, '');
  
  // Add spaces every 4 digits
  const formatted = cleaned.replace(/(\d{4})(?=\d)/g, '$1 ');
  
  return formatted;
};

export const formatExpiryDate = (value: string): string => {
  // Remove all non-digit characters
  const cleaned = value.replace(/\D/g, '');
  
  // Add slash after 2 digits
  if (cleaned.length >= 2) {
    return cleaned.substring(0, 2) + '/' + cleaned.substring(2, 4);
  }
  
  return cleaned;
};