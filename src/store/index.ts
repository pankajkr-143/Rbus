import { create } from 'zustand';
import { User, SearchParams, BookingCart, City, TripWithDetails, FilterOptions, Booking, AdminStats, AdminTicket, AdminPayment, AdminPassenger, AdminTrip } from '../types';

interface AppState {
  // User state
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  
  // Search state
  searchParams: SearchParams;
  searchResults: TripWithDetails[];
  isSearching: boolean;
  
  // Booking state
  cart: BookingCart | null;
  currentTrip: TripWithDetails | null;
  
  // Filter state
  filters: FilterOptions;
  sortBy: string;
  
  // UI state
  showAuthModal: boolean;
  showFilters: boolean;
  currentStep: 'search' | 'results' | 'details' | 'seats' | 'passenger' | 'payment' | 'ticket';
  
  // Admin state
  adminStats: AdminStats | null;
  adminTickets: AdminTicket[];
  adminPayments: AdminPayment[];
  adminPassengers: AdminPassenger[];
  adminTrips: AdminTrip[];
  currentAdminView: string;
  
  // Bookings
  userBookings: Booking[];
  
  // Actions
  setUser: (user: User | null) => void;
  setSearchParams: (params: Partial<SearchParams>) => void;
  setSearchResults: (results: TripWithDetails[]) => void;
  setIsSearching: (loading: boolean) => void;
  setCart: (cart: BookingCart | null) => void;
  setCurrentTrip: (trip: TripWithDetails | null) => void;
  setFilters: (filters: Partial<FilterOptions>) => void;
  setSortBy: (sort: string) => void;
  setShowAuthModal: (show: boolean) => void;
  setShowFilters: (show: boolean) => void;
  setCurrentStep: (step: AppState['currentStep']) => void;
  addBooking: (booking: Booking) => void;
  swapCities: () => void;
  clearSearch: () => void;
  
  // Admin actions
  setAdminStats: (stats: AdminStats) => void;
  setAdminTickets: (tickets: AdminTicket[]) => void;
  setAdminPayments: (payments: AdminPayment[]) => void;
  setAdminPassengers: (passengers: AdminPassenger[]) => void;
  setAdminTrips: (trips: AdminTrip[]) => void;
  setCurrentAdminView: (view: string) => void;
  loginAsAdmin: (username: string, password: string) => boolean;
  logoutAdmin: () => void;
}

const defaultSearchParams: SearchParams = {
  fromCity: null,
  toCity: null,
  departureDate: new Date(),
  passengers: 1,
};

const defaultFilters: FilterOptions = {
  busTypes: [],
  amenities: [],
  operators: [],
  priceRange: [0, 5000],
  departureTime: [0, 24],
  arrivalTime: [0, 24],
  boardingPoints: [],
  droppingPoints: [],
};

export const useAppStore = create<AppState>((set, get) => ({
  // Initial state
  user: null,
  isAuthenticated: false,
  isAdmin: false,
  searchParams: defaultSearchParams,
  searchResults: [],
  isSearching: false,
  cart: null,
  currentTrip: null,
  filters: defaultFilters,
  sortBy: 'best_match',
  showAuthModal: false,
  showFilters: false,
  currentStep: 'search',
  userBookings: [],
  
  // Admin initial state
  adminStats: null,
  adminTickets: [],
  adminPayments: [],
  adminPassengers: [],
  adminTrips: [],
  currentAdminView: 'dashboard',
  
  // Actions
  setUser: (user) => set({ 
    user, 
    isAuthenticated: !!user,
    isAdmin: user?.role === 'ADMIN' 
  }),
  
  setSearchParams: (params) => set((state) => ({
    searchParams: { ...state.searchParams, ...params }
  })),
  
  setSearchResults: (results) => set({ searchResults: results }),
  
  setIsSearching: (loading) => set({ isSearching: loading }),
  
  setCart: (cart) => set({ cart }),
  
  setCurrentTrip: (trip) => set({ currentTrip: trip }),
  
  setFilters: (filters) => set((state) => ({
    filters: { ...state.filters, ...filters }
  })),
  
  setSortBy: (sort) => set({ sortBy: sort }),
  
  setShowAuthModal: (show) => set({ showAuthModal: show }),
  
  setShowFilters: (show) => set({ showFilters: show }),
  
  setCurrentStep: (step) => set({ currentStep: step }),
  
  addBooking: (booking) => set((state) => ({
    userBookings: [booking, ...state.userBookings]
  })),
  
  swapCities: () => set((state) => ({
    searchParams: {
      ...state.searchParams,
      fromCity: state.searchParams.toCity,
      toCity: state.searchParams.fromCity,
    }
  })),
  
  clearSearch: () => set({
    searchParams: defaultSearchParams,
    searchResults: [],
    filters: defaultFilters,
    sortBy: 'best_match',
  }),
  
  // Admin actions
  setAdminStats: (stats) => set({ adminStats: stats }),
  
  setAdminTickets: (tickets) => set({ adminTickets: tickets }),
  
  setAdminPayments: (payments) => set({ adminPayments: payments }),
  
  setAdminPassengers: (passengers) => set({ adminPassengers: passengers }),
  
  setAdminTrips: (trips) => set({ adminTrips: trips }),
  
  setCurrentAdminView: (view) => set({ currentAdminView: view }),
  
  loginAsAdmin: (username, password) => {
    // In real app, this would validate against secure backend
    if (username === 'admin' && password === 'admin123') {
      set({ 
        isAdmin: true, 
        isAuthenticated: true,
        user: {
          id: 'admin1',
          name: 'System Administrator',
          phone: '+91 98765 43210',
          email: 'admin@rishabhtravels.com',
          isVerified: true,
          loyaltyTier: 'PLATINUM',
          walletBalance: 0,
          role: 'ADMIN'
        }
      });
      return true;
    }
    return false;
  },
  
  logoutAdmin: () => set({ 
    isAdmin: false, 
    isAuthenticated: false,
    user: null,
    currentAdminView: 'dashboard'
  }),
}));