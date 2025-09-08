import React, { useState, useEffect } from 'react';
import { useAppStore } from '../store';
import { adminMenuItems, mockAdminStats, mockAdminTickets, mockAdminPayments, mockAdminPassengers, mockAdminTrips } from '../data/mockData';
import { LogOut, Menu, X, ChevronDown, ChevronRight } from 'lucide-react';
import AdminDashboard from './AdminDashboard';
import AdminTickets from './AdminTickets';
import AdminPayments from './AdminPayments';
import AdminPassengers from './AdminPassengers';
import AdminTrips from './AdminTrips';
import AdminReports from './AdminReports';
import AdminSettings from './AdminSettings';

const AdminLayout: React.FC = () => {
  const { 
    isAdmin, 
    logoutAdmin, 
    currentAdminView, 
    setCurrentAdminView,
    setAdminStats,
    setAdminTickets,
    setAdminPayments,
    setAdminPassengers,
    setAdminTrips
  } = useAppStore();
  
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['dashboard']);

  useEffect(() => {
    // Load mock data when component mounts
    setAdminStats(mockAdminStats);
    setAdminTickets(mockAdminTickets);
    setAdminPayments(mockAdminPayments);
    setAdminPassengers(mockAdminPassengers);
    setAdminTrips(mockAdminTrips);
  }, [setAdminStats, setAdminTickets, setAdminPayments, setAdminPassengers, setAdminTrips]);

  const toggleMenu = (menuId: string) => {
    setExpandedMenus(prev => 
      prev.includes(menuId) 
        ? prev.filter(id => id !== menuId)
        : [...prev, menuId]
    );
  };

  const handleLogout = () => {
    logoutAdmin();
  };

  const renderContent = () => {
    switch (currentAdminView) {
      case 'dashboard':
        return <AdminDashboard />;
      case 'tickets':
        return <AdminTickets />;
      case 'payments':
        return <AdminPayments />;
      case 'passengers':
        return <AdminPassengers />;
      case 'trips':
        return <AdminTrips />;
      case 'reports':
        return <AdminReports />;
      case 'settings':
        return <AdminSettings />;
      default:
        return <AdminDashboard />;
    }
  };

  if (!isAdmin) {
    return <div>Access Denied</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-purple-900 via-indigo-900 to-blue-900 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        {/* Sidebar Header - Fixed */}
        <div className="flex items-center justify-between h-16 px-6 border-b border-purple-700 bg-gradient-to-r from-purple-900 to-indigo-900">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">R</span>
            </div>
            <span className="text-white font-bold text-lg">Admin Panel</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-purple-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Menu - Scrollable */}
        <div className="flex flex-col h-full">
          <nav className="flex-1 overflow-y-auto px-3 py-4 scrollbar-thin scrollbar-thumb-purple-600 scrollbar-track-purple-800 hover:scrollbar-thumb-purple-500 relative">
            <div className="space-y-2 pb-4">
              {adminMenuItems.map((menuItem) => (
                <div key={menuItem.id}>
                  {menuItem.submenu ? (
                    <div>
                      <button
                        onClick={() => toggleMenu(menuItem.id)}
                        className={`w-full flex items-center justify-between px-4 py-3 text-left text-purple-100 hover:bg-purple-800/50 rounded-lg transition-colors duration-200 ${
                          expandedMenus.includes(menuItem.id) ? 'bg-purple-800/50' : ''
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <span className="text-xl">{menuItem.icon}</span>
                          <span className="font-medium">{menuItem.title}</span>
                        </div>
                        {expandedMenus.includes(menuItem.id) ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronRight className="w-4 h-4" />
                        )}
                      </button>
                      
                      {expandedMenus.includes(menuItem.id) && (
                        <div className="ml-8 mt-2 space-y-1">
                          {menuItem.submenu?.map((subItem) => (
                            <button
                              key={subItem.id}
                              onClick={() => setCurrentAdminView(subItem.id)}
                              className={`w-full flex items-center space-x-3 px-4 py-2 text-left text-purple-200 hover:bg-purple-700/50 rounded-lg transition-colors duration-200 ${
                                currentAdminView === subItem.id ? 'bg-purple-700/50 text-white' : ''
                              }`}
                            >
                              {subItem.icon && <span className="text-sm">{subItem.icon}</span>}
                              <span className="text-sm">{subItem.title}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <button
                      onClick={() => setCurrentAdminView(menuItem.id)}
                      className={`w-full flex items-center justify-between px-4 py-3 text-left text-purple-100 hover:bg-purple-800/50 rounded-lg transition-colors duration-200 ${
                        currentAdminView === menuItem.id ? 'bg-purple-800/50 text-white' : ''
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-xl">{menuItem.icon}</span>
                        <span className="font-medium">{menuItem.title}</span>
                      </div>
                    </button>
                  )}
                </div>
              ))}
              
              {/* Scroll indicator */}
              <div className="pt-4 text-center">
                <div className="text-purple-400 text-xs opacity-60">
                  Scroll for more options
                </div>
                <div className="flex justify-center mt-2">
                  <div className="w-1 h-1 bg-purple-400 rounded-full animate-pulse"></div>
                  <div className="w-1 h-1 bg-purple-400 rounded-full animate-pulse mx-1" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-1 h-1 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
            
            {/* Scroll to top button */}
            <button
              onClick={() => {
                const nav = document.querySelector('nav');
                if (nav) {
                  nav.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="absolute bottom-4 right-4 w-8 h-8 bg-purple-600 hover:bg-purple-700 text-white rounded-full flex items-center justify-center transition-all duration-200 transform hover:scale-110 shadow-lg"
              title="Scroll to top"
            >
              ↑
            </button>
          </nav>

          {/* Logout Button - Fixed at Bottom */}
          <div className="p-6 border-t border-purple-700 bg-gradient-to-r from-purple-900 to-indigo-900">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center space-x-3 px-4 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-lg hover:from-red-700 hover:to-pink-700 transition-all duration-200 transform hover:scale-105"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className={`lg:ml-64 transition-all duration-300`}>
        {/* Top Header */}
        <header className="bg-white/80 backdrop-blur-sm border-b border-purple-200/50 shadow-lg">
          <div className="flex items-center justify-between px-6 py-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden text-purple-600 hover:text-purple-700"
            >
              <Menu className="w-6 h-6" />
            </button>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-sm text-gray-600">Welcome back,</div>
                <div className="font-semibold text-gray-900">System Administrator</div>
              </div>
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-bold">
                A
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout; 