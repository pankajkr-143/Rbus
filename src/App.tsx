import React from 'react';
import { useAppStore } from './store';
import Header from './components/Header';
import LandingPage from './components/LandingPage';
import SearchResults from './components/SearchResults';
import TripDetails from './components/TripDetails';
import SeatMap from './components/SeatMap';
import PassengerDetails from './components/PassengerDetails';
import Payment from './components/Payment';
import TicketConfirmation from './components/TicketConfirmation';
import AuthModal from './components/AuthModal';
import AdminLayout from './components/AdminLayout';

function App() {
  const { currentStep, showAuthModal, isAdmin } = useAppStore();

  // If user is admin, show admin panel
  if (isAdmin) {
    return <AdminLayout />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {currentStep === 'search' && <LandingPage />}
      {currentStep === 'results' && <SearchResults />}
      {currentStep === 'details' && <TripDetails />}
      {currentStep === 'seats' && <SeatMap seats={[]} selectedSeats={[]} onSeatSelect={() => {}} />}
      {currentStep === 'passenger' && <PassengerDetails />}
      {currentStep === 'payment' && <Payment />}
      {currentStep === 'ticket' && <TicketConfirmation />}
      
      {showAuthModal && <AuthModal />}
    </div>
  );
}

export default App;