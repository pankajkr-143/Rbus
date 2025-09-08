import { PriceBreakdown, Seat, AddOn } from '../types';

export const calculatePrice = (
  seats: Seat[],
  addOns: AddOn[] = [],
  discount: number = 0
): PriceBreakdown => {
  const baseFare = seats.reduce((total, seat) => total + seat.price, 0);
  const addOnTotal = addOns.filter(addon => addon.selected).reduce((total, addon) => total + addon.price, 0);
  const platformFee = Math.min(baseFare * 0.02, 50); // 2% or max Rs. 50
  const taxes = (baseFare + addOnTotal + platformFee) * 0.05; // 5% GST
  const discountAmount = Math.min(discount, baseFare * 0.3); // Max 30% discount
  
  const total = baseFare + addOnTotal + platformFee + taxes - discountAmount;
  
  return {
    baseFare,
    taxes: Math.round(taxes),
    platformFee: Math.round(platformFee),
    addOns: addOnTotal,
    discount: discountAmount,
    total: Math.round(total)
  };
};

export const formatCurrency = (amount: number, currency: string = 'INR') => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const generatePNR = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};