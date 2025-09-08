export interface User {
  id: string;
  name: string;
  phone: string;
  email: string;
  isVerified: boolean;
  loyaltyTier: 'SILVER' | 'GOLD' | 'PLATINUM';
  walletBalance: number;
  role: 'USER' | 'ADMIN';
}

export interface City {
  id: string;
  name: string;
  state: string;
  popular: boolean;
}

export interface BusStop {
  id: string;
  name: string;
  cityId: string;
  address: string;
  landmark: string;
  lat: number;
  lng: number;
  timing?: string;
}

export interface BusOperator {
  id: string;
  name: string;
  rating: number;
  totalTrips: number;
  logo?: string;
  verified: boolean;
}

export interface Bus {
  id: string;
  operatorId: string;
  name: string;
  type: 'AC' | 'NON_AC';
  category: 'SEATER' | 'SLEEPER' | 'SEMI_SLEEPER';
  brand: string;
  amenities: string[];
  photos: string[];
  layout: SeatLayout;
  safetyRating: number;
}

export interface SeatLayout {
  id: string;
  decks: number;
  totalSeats: number;
  rows: number;
  seatsPerRow: number;
  seats: Seat[];
}

export interface Seat {
  id: string;
  row: number;
  column: number;
  deck: number;
  type: 'SEATER' | 'SLEEPER_LOWER' | 'SLEEPER_UPPER';
  position: 'WINDOW' | 'AISLE' | 'MIDDLE';
  isLadiesOnly: boolean;
  price: number;
  status: 'AVAILABLE' | 'BOOKED' | 'HELD' | 'BLOCKED';
}

export interface Trip {
  id: string;
  busId: string;
  routeId: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  availableSeats: number;
  startingPrice: number;
  boardingPoints: BusStop[];
  droppingPoints: BusStop[];
  cancellationPolicy: string;
  reschedulePolicy: string;
  isLiveTracked: boolean;
}

export interface TripWithDetails extends Trip {
  bus: Bus;
  operator: BusOperator;
  route: Route;
}

export interface Route {
  id: string;
  fromCityId: string;
  toCityId: string;
  distance: number;
  duration: string;
  popular: boolean;
}

export interface SearchParams {
  fromCity: City | null;
  toCity: City | null;
  departureDate: Date;
  returnDate?: Date;
  passengers: number;
}

export interface BookingCart {
  tripId: string;
  selectedSeats: Seat[];
  boardingPoint: BusStop;
  droppingPoint: BusStop;
  passengers: Passenger[];
  addOns: AddOn[];
  holdExpiresAt: Date;
  priceBreakdown: PriceBreakdown;
  contactDetails?: {
    email: string;
    emergencyContact: string;
  };
}

export interface Passenger {
  id: string;
  name: string;
  age: number;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  seatId: string;
  aadharNumber: string;
  phoneNumber: string;
  address: string;
}

export interface AddOn {
  id: string;
  name: string;
  description: string;
  price: number;
  selected: boolean;
}

export interface PriceBreakdown {
  baseFare: number;
  taxes: number;
  platformFee: number;
  addOns: number;
  discount: number;
  total: number;
}

export interface Booking {
  id: string;
  pnr: string;
  userId: string;
  tripId: string;
  status: 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';
  passengers: Passenger[];
  seats: Seat[];
  boardingPoint: BusStop;
  droppingPoint: BusStop;
  priceBreakdown: PriceBreakdown;
  boardingOtp: string;
  qrCode: string;
  createdAt: string;
  travelDate: string;
  contactDetails?: {
    email: string;
    emergencyContact: string;
  };
  transactionId?: string;
  paymentMethod?: string;
}

export interface PaymentMethod {
  type: 'UPI' | 'CARD' | 'NETBANKING' | 'WALLET';
  label: string;
  icon: string;
  enabled: boolean;
}

export interface FilterOptions {
  busTypes: string[];
  amenities: string[];
  operators: string[];
  priceRange: [number, number];
  departureTime: [number, number];
  arrivalTime: [number, number];
  boardingPoints: string[];
  droppingPoints: string[];
}

export interface SortOption {
  value: string;
  label: string;
}

export interface AdminStats {
  totalBookings: number;
  totalRevenue: number;
  totalPassengers: number;
  activeTrips: number;
  cancelledBookings: number;
  pendingPayments: number;
  monthlyRevenue: number[];
  dailyBookings: number[];
}

export interface AdminTicket {
  id: string;
  pnr: string;
  userId: string;
  userName: string;
  userPhone: string;
  tripId: string;
  busName: string;
  operatorName: string;
  fromCity: string;
  toCity: string;
  departureTime: string;
  arrivalTime: string;
  passengers: Passenger[];
  seats: Seat[];
  totalAmount: number;
  status: 'CONFIRMED' | 'CANCELLED' | 'COMPLETED' | 'PENDING';
  paymentStatus: 'PAID' | 'PENDING' | 'FAILED' | 'REFUNDED';
  bookingDate: string;
  travelDate: string;
  paymentMethod?: string;
  transactionId?: string;
}

export interface AdminPayment {
  id: string;
  bookingId: string;
  amount: number;
  paymentMethod: string;
  status: 'SUCCESS' | 'PENDING' | 'FAILED' | 'REFUNDED';
  transactionId: string;
  paymentDate: string;
  refundAmount?: number;
  refundDate?: string;
  gateway: string;
}

export interface AdminPassenger {
  id: string;
  name: string;
  age: number;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  seatNumber: string;
  aadharNumber: string;
  phoneNumber: string;
  address: string;
  bookingId: string;
  tripDetails: string;
  status: 'ACTIVE' | 'CANCELLED' | 'COMPLETED';
}

export interface AdminTrip {
  id: string;
  busName: string;
  operatorName: string;
  fromCity: string;
  toCity: string;
  departureTime: string;
  arrivalTime: string;
  totalSeats: number;
  bookedSeats: number;
  availableSeats: number;
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  revenue: number;
  occupancyRate: number;
}

export interface AdminMenu {
  id: string;
  title: string;
  icon: string;
  path: string;
  submenu?: AdminSubmenu[];
}

export interface AdminSubmenu {
  id: string;
  title: string;
  path: string;
  icon?: string;
}