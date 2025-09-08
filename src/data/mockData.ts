import { City, BusOperator, Bus, Trip, TripWithDetails, Route, BusStop, AdminStats, AdminTicket, AdminPayment, AdminPassenger, AdminTrip, AdminMenu } from '../types';

export const mockCities: City[] = [
  { id: '1', name: 'Delhi', state: 'Delhi', popular: true },
  { id: '2', name: 'Mumbai', state: 'Maharashtra', popular: true },
  { id: '3', name: 'Bangalore', state: 'Karnataka', popular: true },
  { id: '4', name: 'Chennai', state: 'Tamil Nadu', popular: true },
  { id: '5', name: 'Hyderabad', state: 'Telangana', popular: true },
  { id: '6', name: 'Pune', state: 'Maharashtra', popular: true },
  { id: '7', name: 'Kolkata', state: 'West Bengal', popular: true },
  { id: '8', name: 'Jaipur', state: 'Rajasthan', popular: true },
  { id: '9', name: 'Ahmedabad', state: 'Gujarat', popular: false },
  { id: '10', name: 'Surat', state: 'Gujarat', popular: false },
];

export const mockOperators: BusOperator[] = [
  { id: '1', name: 'Volvo Premium', rating: 4.5, totalTrips: 1250, verified: true },
  { id: '2', name: 'Rishabh Travels Express', rating: 4.2, totalTrips: 890, verified: true },
  { id: '3', name: 'Travels Plus', rating: 4.0, totalTrips: 650, verified: true },
  { id: '4', name: 'Royal Roadways', rating: 4.3, totalTrips: 420, verified: true },
  { id: '5', name: 'Smart Transport', rating: 3.9, totalTrips: 320, verified: true },
  { id: '6', name: 'Express Lines', rating: 4.1, totalTrips: 580, verified: true },
  { id: '7', name: 'City Connect', rating: 3.8, totalTrips: 450, verified: true },
];

export const mockBuses: Bus[] = [
  {
    id: '1',
    operatorId: '1',
    name: 'Volvo Multi-Axle AC Sleeper',
    type: 'AC',
    category: 'SLEEPER',
    brand: 'Volvo',
    amenities: ['WiFi', 'Charging Point', 'Blanket', 'Water Bottle', 'GPS Tracking'],
    photos: [
      'https://images.pexels.com/photos/1108701/pexels-photo-1108701.jpeg',
      'https://images.pexels.com/photos/280310/pexels-photo-280310.jpeg'
    ],
    layout: {
      id: '1',
      decks: 2,
      totalSeats: 40,
      rows: 10,
      seatsPerRow: 4,
      seats: []
    },
    safetyRating: 4.8
  },
  {
    id: '2',
    operatorId: '2',
    name: 'AC Semi Sleeper',
    type: 'AC',
    category: 'SEMI_SLEEPER',
    brand: 'Ashok Leyland',
    amenities: ['Charging Point', 'Water Bottle', 'GPS Tracking'],
    photos: ['https://images.pexels.com/photos/1108701/pexels-photo-1108701.jpeg'],
    layout: {
      id: '2',
      decks: 1,
      totalSeats: 35,
      rows: 12,
      seatsPerRow: 3,
      seats: []
    },
    safetyRating: 4.3
  },
  {
    id: '3',
    operatorId: '3',
    name: 'Non-AC Seater',
    type: 'NON_AC',
    category: 'SEATER',
    brand: 'Tata',
    amenities: ['Water Bottle'],
    photos: ['https://images.pexels.com/photos/1108701/pexels-photo-1108701.jpeg'],
    layout: {
      id: '3',
      decks: 1,
      totalSeats: 42,
      rows: 14,
      seatsPerRow: 3,
      seats: []
    },
    safetyRating: 4.0
  },
  {
    id: '4',
    operatorId: '4',
    name: 'AC Seater Premium',
    type: 'AC',
    category: 'SEATER',
    brand: 'BharatBenz',
    amenities: ['WiFi', 'Charging Point', 'Water Bottle', 'GPS Tracking', 'Blanket'],
    photos: ['https://images.pexels.com/photos/280310/pexels-photo-280310.jpeg'],
    layout: {
      id: '4',
      decks: 1,
      totalSeats: 38,
      rows: 13,
      seatsPerRow: 3,
      seats: []
    },
    safetyRating: 4.5
  },
  {
    id: '5',
    operatorId: '5',
    name: 'Non-AC Sleeper',
    type: 'NON_AC',
    category: 'SLEEPER',
    brand: 'Ashok Leyland',
    amenities: ['Water Bottle', 'Blanket'],
    photos: ['https://images.pexels.com/photos/1108701/pexels-photo-1108701.jpeg'],
    layout: {
      id: '5',
      decks: 2,
      totalSeats: 36,
      rows: 9,
      seatsPerRow: 4,
      seats: []
    },
    safetyRating: 3.8
  },
  {
    id: '6',
    operatorId: '6',
    name: 'AC Semi Sleeper Deluxe',
    type: 'AC',
    category: 'SEMI_SLEEPER',
    brand: 'Volvo',
    amenities: ['WiFi', 'Charging Point', 'Water Bottle', 'GPS Tracking', 'Blanket', 'Pillow'],
    photos: ['https://images.pexels.com/photos/280310/pexels-photo-280310.jpeg'],
    layout: {
      id: '6',
      decks: 1,
      totalSeats: 32,
      rows: 11,
      seatsPerRow: 3,
      seats: []
    },
    safetyRating: 4.4
  },
  {
    id: '7',
    operatorId: '7',
    name: 'Non-AC Semi Sleeper',
    type: 'NON_AC',
    category: 'SEMI_SLEEPER',
    brand: 'Tata',
    amenities: ['Water Bottle'],
    photos: ['https://images.pexels.com/photos/1108701/pexels-photo-1108701.jpeg'],
    layout: {
      id: '7',
      decks: 1,
      totalSeats: 40,
      rows: 13,
      seatsPerRow: 3,
      seats: []
    },
    safetyRating: 3.9
  }
];

export const mockRoutes: Route[] = [
  {
    id: '1',
    fromCityId: '1',
    toCityId: '8',
    distance: 280,
    duration: '5h 30m',
    popular: true
  },
  {
    id: '2',
    fromCityId: '1',
    toCityId: '2',
    distance: 1400,
    duration: '14h 20m',
    popular: true
  },
  {
    id: '3',
    fromCityId: '1',
    toCityId: '3',
    distance: 2150,
    duration: '18h 45m',
    popular: true
  },
  {
    id: '4',
    fromCityId: '2',
    toCityId: '6',
    distance: 150,
    duration: '3h 30m',
    popular: true
  }
];

export const mockBoardingPoints: BusStop[] = [
  {
    id: 'bp1',
    name: 'ISBT Kashmere Gate',
    cityId: '1',
    address: 'Kashmere Gate, Delhi',
    landmark: 'Near Metro Station',
    lat: 28.6681,
    lng: 77.2316,
    timing: '21:00'
  },
  {
    id: 'bp2',
    name: 'Majnu Ka Tilla',
    cityId: '1',
    address: 'Majnu Ka Tilla, Delhi',
    landmark: 'Opposite Tibetan Market',
    lat: 28.6912,
    lng: 77.2203,
    timing: '21:30'
  },
  {
    id: 'bp3',
    name: 'Anand Vihar ISBT',
    cityId: '1',
    address: 'Anand Vihar, Delhi',
    landmark: 'Near Railway Station',
    lat: 28.6504,
    lng: 77.3152,
    timing: '20:00'
  }
];

export const mockDroppingPoints: BusStop[] = [
  {
    id: 'dp1',
    name: 'Sindhi Camp Bus Stand',
    cityId: '8',
    address: 'Sindhi Camp, Jaipur',
    landmark: 'Main Bus Stand',
    lat: 26.9124,
    lng: 75.7873,
    timing: '02:30'
  },
  {
    id: 'dp2',
    name: 'Vaishali Nagar',
    cityId: '8',
    address: 'Vaishali Nagar, Jaipur',
    landmark: 'Near Metro Station',
    lat: 26.9356,
    lng: 75.7531,
    timing: '03:00'
  },
  {
    id: 'dp3',
    name: 'Central Bus Stand',
    cityId: '2',
    address: 'Central Mumbai',
    landmark: 'Near Railway Station',
    lat: 19.0760,
    lng: 72.8777,
    timing: '11:20'
  }
];

// Generate seat layout for demonstration
const generateSeats = (layoutId: string, totalSeats: number, category: 'SEATER' | 'SLEEPER' | 'SEMI_SLEEPER') => {
  const seats: any[] = [];
  const isSleeperBus = category === 'SLEEPER';
  const decks = isSleeperBus ? 2 : 1;
  
  for (let i = 0; i < totalSeats; i++) {
    const seatNumber = i + 1;
    const row = Math.ceil(seatNumber / 4);
    const column = ((seatNumber - 1) % 4) + 1;
    const deck = isSleeperBus ? (seatNumber <= totalSeats / 2 ? 1 : 2) : 1;
    
    seats.push({
      id: `${layoutId}-${seatNumber}`,
      row,
      column,
      deck,
      type: isSleeperBus ? (deck === 1 ? 'SLEEPER_LOWER' : 'SLEEPER_UPPER') : 'SEATER',
      position: column === 1 || column === 4 ? 'WINDOW' : column === 2 || column === 3 ? 'AISLE' : 'MIDDLE',
      isLadiesOnly: seatNumber % 7 === 0, // Some seats for ladies only
      price: isSleeperBus ? 1200 + (deck === 1 ? 200 : 0) : 800,
      status: Math.random() > 0.3 ? 'AVAILABLE' : 'BOOKED'
    });
  }
  
  return seats;
};

// Update bus layouts with generated seats
mockBuses.forEach(bus => {
  bus.layout.seats = generateSeats(bus.layout.id, bus.layout.totalSeats, bus.category);
});

export const mockTrips: TripWithDetails[] = [
  {
    id: '1',
    busId: '1',
    routeId: '1',
    departureTime: '21:00',
    arrivalTime: '02:30',
    duration: '5h 30m',
    availableSeats: 15,
    startingPrice: 1200,
    boardingPoints: [mockBoardingPoints[0], mockBoardingPoints[1]],
    droppingPoints: [mockDroppingPoints[0], mockDroppingPoints[1]],
    cancellationPolicy: 'Free cancellation till 6 hours before departure',
    reschedulePolicy: 'Reschedule allowed with Rs. 100 fee',
    isLiveTracked: true,
    bus: mockBuses[0],
    operator: mockOperators[0],
    route: mockRoutes[0]
  },
  {
    id: '2',
    busId: '2',
    routeId: '1',
    departureTime: '22:30',
    arrivalTime: '04:15',
    duration: '5h 45m',
    availableSeats: 8,
    startingPrice: 950,
    boardingPoints: [mockBoardingPoints[0]],
    droppingPoints: [mockDroppingPoints[0]],
    cancellationPolicy: 'Cancellation fee applies 24 hours before departure',
    reschedulePolicy: 'One free reschedule allowed',
    isLiveTracked: false,
    bus: mockBuses[1],
    operator: mockOperators[1],
    route: mockRoutes[0]
  },
  {
    id: '3',
    busId: '3',
    routeId: '1',
    departureTime: '18:00',
    arrivalTime: '23:30',
    duration: '5h 30m',
    availableSeats: 25,
    startingPrice: 650,
    boardingPoints: [mockBoardingPoints[2]],
    droppingPoints: [mockDroppingPoints[0]],
    cancellationPolicy: 'Cancellation fee applies 12 hours before departure',
    reschedulePolicy: 'Reschedule with Rs. 150 fee',
    isLiveTracked: false,
    bus: mockBuses[2],
    operator: mockOperators[2],
    route: mockRoutes[0]
  },
  {
    id: '4',
    busId: '4',
    routeId: '1',
    departureTime: '19:30',
    arrivalTime: '01:00',
    duration: '5h 30m',
    availableSeats: 12,
    startingPrice: 1100,
    boardingPoints: [mockBoardingPoints[0], mockBoardingPoints[1]],
    droppingPoints: [mockDroppingPoints[0], mockDroppingPoints[1]],
    cancellationPolicy: 'Free cancellation till 8 hours before departure',
    reschedulePolicy: 'Free reschedule allowed once',
    isLiveTracked: true,
    bus: mockBuses[3],
    operator: mockOperators[3],
    route: mockRoutes[0]
  },
  {
    id: '5',
    busId: '5',
    routeId: '1',
    departureTime: '20:00',
    arrivalTime: '01:30',
    duration: '5h 30m',
    availableSeats: 20,
    startingPrice: 750,
    boardingPoints: [mockBoardingPoints[2]],
    droppingPoints: [mockDroppingPoints[0]],
    cancellationPolicy: 'Cancellation fee applies 6 hours before departure',
    reschedulePolicy: 'Reschedule with Rs. 100 fee',
    isLiveTracked: false,
    bus: mockBuses[4],
    operator: mockOperators[4],
    route: mockRoutes[0]
  },
  {
    id: '6',
    busId: '6',
    routeId: '1',
    departureTime: '21:30',
    arrivalTime: '03:00',
    duration: '5h 30m',
    availableSeats: 18,
    startingPrice: 1300,
    boardingPoints: [mockBoardingPoints[0]],
    droppingPoints: [mockDroppingPoints[0]],
    cancellationPolicy: 'Free cancellation till 12 hours before departure',
    reschedulePolicy: 'Free reschedule allowed twice',
    isLiveTracked: true,
    bus: mockBuses[5],
    operator: mockOperators[5],
    route: mockRoutes[0]
  },
  {
    id: '7',
    busId: '7',
    routeId: '1',
    departureTime: '17:30',
    arrivalTime: '23:00',
    duration: '5h 30m',
    availableSeats: 30,
    startingPrice: 600,
    boardingPoints: [mockBoardingPoints[2]],
    droppingPoints: [mockDroppingPoints[0]],
    cancellationPolicy: 'Cancellation fee applies 4 hours before departure',
    reschedulePolicy: 'Reschedule with Rs. 200 fee',
    isLiveTracked: false,
    bus: mockBuses[6],
    operator: mockOperators[6],
    route: mockRoutes[0]
  }
];

export const popularRoutes = [
  { from: 'Delhi', to: 'Jaipur', trips: 45 },
  { from: 'Mumbai', to: 'Pune', trips: 38 },
  { from: 'Bangalore', to: 'Chennai', trips: 32 },
  { from: 'Delhi', to: 'Chandigarh', trips: 28 },
];

export const mockOffers = [
  {
    id: '1',
    title: 'First Ride Free',
    description: 'Get up to Rs. 150 off on your first booking',
    code: 'FIRST150',
    discount: 150,
    image: 'https://images.pexels.com/photos/1108701/pexels-photo-1108701.jpeg'
  },
  {
    id: '2',
    title: 'Weekend Special',
    description: 'Save 20% on weekend travels',
    code: 'WEEKEND20',
    discount: 20,
    image: 'https://images.pexels.com/photos/280310/pexels-photo-280310.jpeg'
  }
];

// Admin Mock Data
export const mockAdminStats: AdminStats = {
  totalBookings: 1247,
  totalRevenue: 1845000,
  totalPassengers: 3120,
  activeTrips: 45,
  cancelledBookings: 89,
  pendingPayments: 23,
  monthlyRevenue: [125000, 145000, 167000, 189000, 201000, 184500, 198000, 212000, 195000, 187000, 203000, 184500],
  dailyBookings: [45, 52, 48, 61, 58, 67, 72, 65, 58, 63, 59, 66, 71, 68, 74, 69, 76, 73, 78, 75, 81, 79, 83, 80, 85, 82, 87, 84, 89, 86, 91]
};

export const mockAdminTickets: AdminTicket[] = [
  {
    id: 't1',
    pnr: 'RB202412001',
    userId: 'u1',
    userName: 'Rahul Sharma',
    userPhone: '+91 98765 43210',
    tripId: 'trip1',
    busName: 'Volvo Multi-Axle AC Sleeper',
    operatorName: 'Volvo Premium',
    fromCity: 'Delhi',
    toCity: 'Jaipur',
    departureTime: '21:00',
    arrivalTime: '02:30',
    passengers: [
      {
        id: 'p1',
        name: 'Rahul Sharma',
        age: 28,
        gender: 'MALE',
        seatId: 'seat1',
        aadharNumber: '1234-5678-9012',
        phoneNumber: '+91 98765 43210',
        address: '123, Green Park, Delhi'
      }
    ],
    seats: [],
    totalAmount: 1200,
    status: 'CONFIRMED',
    paymentStatus: 'PAID',
    bookingDate: '2024-12-01T10:30:00Z',
    travelDate: '2024-12-15T21:00:00Z',
    paymentMethod: 'UPI',
    transactionId: 'TXN123456789'
  },
  {
    id: 't2',
    pnr: 'RB202412002',
    userId: 'u2',
    userName: 'Priya Patel',
    userPhone: '+91 87654 32109',
    tripId: 'trip2',
    busName: 'AC Semi Sleeper',
    operatorName: 'Rishabh Travels Express',
    fromCity: 'Delhi',
    toCity: 'Jaipur',
    departureTime: '22:30',
    arrivalTime: '04:15',
    passengers: [
      {
        id: 'p2',
        name: 'Priya Patel',
        age: 25,
        gender: 'FEMALE',
        seatId: 'seat2',
        aadharNumber: '2345-6789-0123',
        phoneNumber: '+91 87654 32109',
        address: '456, Saket, Delhi'
      }
    ],
    seats: [],
    totalAmount: 950,
    status: 'CONFIRMED',
    paymentStatus: 'PAID',
    bookingDate: '2024-12-01T11:15:00Z',
    travelDate: '2024-12-15T22:30:00Z',
    paymentMethod: 'CARD',
    transactionId: 'TXN987654321'
  },
  {
    id: 't3',
    pnr: 'RB202412003',
    userId: 'u3',
    userName: 'Amit Kumar',
    userPhone: '+91 76543 21098',
    tripId: 'trip3',
    busName: 'Non-AC Seater',
    operatorName: 'Travels Plus',
    fromCity: 'Delhi',
    toCity: 'Jaipur',
    departureTime: '18:00',
    arrivalTime: '23:30',
    passengers: [
      {
        id: 'p3',
        name: 'Amit Kumar',
        age: 32,
        gender: 'MALE',
        seatId: 'seat3',
        aadharNumber: '3456-7890-1234',
        phoneNumber: '+91 76543 21098',
        address: '789, Dwarka, Delhi'
      }
    ],
    seats: [],
    totalAmount: 650,
    status: 'CANCELLED',
    paymentStatus: 'REFUNDED',
    bookingDate: '2024-12-01T09:45:00Z',
    travelDate: '2024-12-15T18:00:00Z',
    paymentMethod: 'UPI',
    transactionId: 'TXN456789012'
  }
];

export const mockAdminPayments: AdminPayment[] = [
  {
    id: 'pay1',
    bookingId: 't1',
    amount: 1200,
    paymentMethod: 'UPI',
    status: 'SUCCESS',
    transactionId: 'TXN123456789',
    paymentDate: '2024-12-01T10:35:00Z',
    gateway: 'PhonePe'
  },
  {
    id: 'pay2',
    bookingId: 't2',
    amount: 950,
    paymentMethod: 'CARD',
    status: 'SUCCESS',
    transactionId: 'TXN987654321',
    paymentDate: '2024-12-01T11:20:00Z',
    gateway: 'Razorpay'
  },
  {
    id: 'pay3',
    bookingId: 't3',
    amount: 650,
    paymentMethod: 'UPI',
    status: 'REFUNDED',
    transactionId: 'TXN456789012',
    paymentDate: '2024-12-01T09:50:00Z',
    refundAmount: 650,
    refundDate: '2024-12-02T14:30:00Z',
    gateway: 'PhonePe'
  }
];

export const mockAdminPassengers: AdminPassenger[] = [
  {
    id: 'p1',
    name: 'Rahul Sharma',
    age: 28,
    gender: 'MALE',
    seatNumber: '1A',
    aadharNumber: '1234-5678-9012',
    phoneNumber: '+91 98765 43210',
    address: '123, Green Park, Delhi',
    bookingId: 't1',
    tripDetails: 'Delhi → Jaipur (15 Dec, 9:00 PM)',
    status: 'ACTIVE'
  },
  {
    id: 'p2',
    name: 'Priya Patel',
    age: 25,
    gender: 'FEMALE',
    seatNumber: '2B',
    aadharNumber: '2345-6789-0123',
    phoneNumber: '+91 87654 32109',
    address: '456, Saket, Delhi',
    bookingId: 't2',
    tripDetails: 'Delhi → Jaipur (15 Dec, 10:30 PM)',
    status: 'ACTIVE'
  },
  {
    id: 'p3',
    name: 'Amit Kumar',
    age: 32,
    gender: 'MALE',
    seatNumber: '3C',
    aadharNumber: '3456-7890-1234',
    phoneNumber: '+91 76543 21098',
    address: '789, Dwarka, Delhi',
    bookingId: 't3',
    tripDetails: 'Delhi → Jaipur (15 Dec, 6:00 PM)',
    status: 'CANCELLED'
  }
];

export const mockAdminTrips: AdminTrip[] = [
  {
    id: 'trip1',
    busName: 'Volvo Multi-Axle AC Sleeper',
    operatorName: 'Volvo Premium',
    fromCity: 'Delhi',
    toCity: 'Jaipur',
    departureTime: '21:00',
    arrivalTime: '02:30',
    totalSeats: 40,
    bookedSeats: 25,
    availableSeats: 15,
    status: 'SCHEDULED',
    revenue: 30000,
    occupancyRate: 62.5
  },
  {
    id: 'trip2',
    busName: 'AC Semi Sleeper',
    operatorName: 'Rishabh Travels Express',
    fromCity: 'Delhi',
    toCity: 'Jaipur',
    departureTime: '22:30',
    arrivalTime: '04:15',
    totalSeats: 35,
    bookedSeats: 28,
    availableSeats: 7,
    status: 'SCHEDULED',
    revenue: 26600,
    occupancyRate: 80.0
  },
  {
    id: 'trip3',
    busName: 'Non-AC Seater',
    operatorName: 'Travels Plus',
    fromCity: 'Delhi',
    toCity: 'Jaipur',
    departureTime: '18:00',
    arrivalTime: '23:30',
    totalSeats: 42,
    bookedSeats: 35,
    availableSeats: 7,
    status: 'SCHEDULED',
    revenue: 22750,
    occupancyRate: 83.3
  }
];

export const adminMenuItems: AdminMenu[] = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    icon: '📊',
    path: '/admin/dashboard'
  },
  {
    id: 'tickets',
    title: 'Ticket Management',
    icon: '🎫',
    path: '/admin/tickets',
    submenu: [
      { id: 'all-tickets', title: 'All Tickets', path: '/admin/tickets/all' },
      { id: 'confirmed', title: 'Confirmed', path: '/admin/tickets/confirmed' },
      { id: 'pending', title: 'Pending', path: '/admin/tickets/pending' },
      { id: 'cancelled', title: 'Cancelled', path: '/admin/tickets/cancelled' },
      { id: 'completed', title: 'Completed', path: '/admin/tickets/completed' },
      { id: 'refunded', title: 'Refunded', path: '/admin/tickets/refunded' }
    ]
  },
  {
    id: 'payments',
    title: 'Payment Management',
    icon: '💳',
    path: '/admin/payments',
    submenu: [
      { id: 'all-payments', title: 'All Payments', path: '/admin/payments/all' },
      { id: 'successful', title: 'Successful', path: '/admin/payments/successful' },
      { id: 'pending', title: 'Pending', path: '/admin/payments/pending' },
      { id: 'failed', title: 'Failed', path: '/admin/payments/failed' },
      { id: 'refunds', title: 'Refunds', path: '/admin/payments/refunds' },
      { id: 'disputes', title: 'Disputes', path: '/admin/payments/disputes' }
    ]
  },
  {
    id: 'passengers',
    title: 'Passenger Details',
    icon: '👥',
    path: '/admin/passengers',
    submenu: [
      { id: 'all-passengers', title: 'All Passengers', path: '/admin/passengers/all' },
      { id: 'active', title: 'Active', path: '/admin/passengers/active' },
      { id: 'completed', title: 'Completed', path: '/admin/passengers/completed' },
      { id: 'cancelled', title: 'Cancelled', path: '/admin/passengers/cancelled' },
      { id: 'vip', title: 'VIP Passengers', path: '/admin/passengers/vip' },
      { id: 'blacklist', title: 'Blacklisted', path: '/admin/passengers/blacklist' }
    ]
  },
  {
    id: 'trips',
    title: 'Trip Management',
    icon: '🚌',
    path: '/admin/trips',
    submenu: [
      { id: 'all-trips', title: 'All Trips', path: '/admin/trips/all' },
      { id: 'scheduled', title: 'Scheduled', path: '/admin/trips/scheduled' },
      { id: 'in-progress', title: 'In Progress', path: '/admin/trips/in-progress' },
      { id: 'completed', title: 'Completed', path: '/admin/trips/completed' },
      { id: 'cancelled', title: 'Cancelled', path: '/admin/trips/cancelled' },
      { id: 'delayed', title: 'Delayed', path: '/admin/trips/delayed' }
    ]
  },
  {
    id: 'reports',
    title: 'Reports & Analytics',
    icon: '📈',
    path: '/admin/reports',
    submenu: [
      { id: 'revenue', title: 'Revenue Report', path: '/admin/reports/revenue' },
      { id: 'occupancy', title: 'Occupancy Report', path: '/admin/reports/occupancy' },
      { id: 'cancellations', title: 'Cancellation Report', path: '/admin/reports/cancellations' },
      { id: 'performance', title: 'Performance Report', path: '/admin/reports/performance' },
      { id: 'customer', title: 'Customer Analytics', path: '/admin/reports/customer' },
      { id: 'route', title: 'Route Analysis', path: '/admin/reports/route' }
    ]
  },
  {
    id: 'operations',
    title: 'Operations',
    icon: '⚙️',
    path: '/admin/operations',
    submenu: [
      { id: 'fleet', title: 'Fleet Management', path: '/admin/operations/fleet' },
      { id: 'drivers', title: 'Driver Management', path: '/admin/operations/drivers' },
      { id: 'routes', title: 'Route Planning', path: '/admin/operations/routes' },
      { id: 'schedules', title: 'Schedule Management', path: '/admin/operations/schedules' },
      { id: 'maintenance', title: 'Maintenance', path: '/admin/operations/maintenance' },
      { id: 'fuel', title: 'Fuel Management', path: '/admin/operations/fuel' }
    ]
  },
  {
    id: 'customer-service',
    title: 'Customer Service',
    icon: '🎧',
    path: '/admin/customer-service',
    submenu: [
      { id: 'support-tickets', title: 'Support Tickets', path: '/admin/customer-service/tickets' },
      { id: 'complaints', title: 'Complaints', path: '/admin/customer-service/complaints' },
      { id: 'feedback', title: 'Feedback', path: '/admin/customer-service/feedback' },
      { id: 'live-chat', title: 'Live Chat', path: '/admin/customer-service/chat' },
      { id: 'faq', title: 'FAQ Management', path: '/admin/customer-service/faq' },
      { id: 'knowledge-base', title: 'Knowledge Base', path: '/admin/customer-service/kb' }
    ]
  },
  {
    id: 'marketing',
    title: 'Marketing',
    icon: '📢',
    path: '/admin/marketing',
    submenu: [
      { id: 'campaigns', title: 'Campaigns', path: '/admin/marketing/campaigns' },
      { id: 'offers', title: 'Offers & Promotions', path: '/admin/marketing/offers' },
      { id: 'email', title: 'Email Marketing', path: '/admin/marketing/email' },
      { id: 'sms', title: 'SMS Marketing', path: '/admin/marketing/sms' },
      { id: 'social', title: 'Social Media', path: '/admin/marketing/social' },
      { id: 'loyalty', title: 'Loyalty Program', path: '/admin/marketing/loyalty' }
    ]
  },
  {
    id: 'finance',
    title: 'Finance',
    icon: '💰',
    path: '/admin/finance',
    submenu: [
      { id: 'accounts', title: 'Accounts', path: '/admin/finance/accounts' },
      { id: 'invoices', title: 'Invoices', path: '/admin/finance/invoices' },
      { id: 'expenses', title: 'Expenses', path: '/admin/finance/expenses' },
      { id: 'payroll', title: 'Payroll', path: '/admin/finance/payroll' },
      { id: 'tax', title: 'Tax Management', path: '/admin/finance/tax' },
      { id: 'audit', title: 'Audit Trail', path: '/admin/finance/audit' }
    ]
  },
  {
    id: 'settings',
    title: 'Settings',
    icon: '⚙️',
    path: '/admin/settings'
  }
];

// Admin credentials (in real app, this would be in a secure database)
export const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'admin123',
  email: 'admin@rishabhtravels.com',
  name: 'System Administrator'
};