import React, { useState, useMemo } from 'react';
import { useAppStore } from '../store';
import TripCard from './TripCard';
import { Filter, SlidersHorizontal, ArrowUpDown, ArrowLeft } from 'lucide-react';
import { formatDate } from '../utils';

const defaultFilters = {
  busTypes: [],
  amenities: [],
  operators: [],
  priceRange: [0, 5000] as [number, number],
  departureTime: [0, 24] as [number, number],
  arrivalTime: [0, 24] as [number, number],
  boardingPoints: [],
  droppingPoints: [],
};

const SearchResults: React.FC = () => {
  const { 
    searchParams, 
    searchResults, 
    isSearching, 
    filters,
    sortBy,
    setSortBy,
    setShowFilters,
    showFilters,
    setFilters,
    setCurrentStep
  } = useAppStore();

  const [showSortMenu, setShowSortMenu] = useState(false);

  const sortOptions = [
    { value: 'best_match', label: 'Best Match' },
    { value: 'price_low', label: 'Price: Low to High' },
    { value: 'price_high', label: 'Price: High to Low' },
    { value: 'departure_early', label: 'Departure: Earliest First' },
    { value: 'departure_late', label: 'Departure: Latest First' },
    { value: 'duration_short', label: 'Duration: Shortest First' },
    { value: 'rating_high', label: 'Rating: Highest First' },
  ];

  // Apply filters to search results
  const filteredResults = useMemo(() => {
    let filtered = [...searchResults];

    // Filter by bus type
    if (filters.busTypes.length > 0) {
      filtered = filtered.filter(trip => 
        filters.busTypes.some(type => 
          trip.bus.name.toLowerCase().includes(type.toLowerCase()) ||
          trip.bus.type?.toLowerCase().includes(type.toLowerCase())
        )
      );
    }

    // Filter by amenities
    if (filters.amenities.length > 0) {
      filtered = filtered.filter(trip => 
        filters.amenities.every(amenity => 
          trip.bus.amenities.some(tripAmenity => 
            tripAmenity.toLowerCase().includes(amenity.toLowerCase())
          )
        )
      );
    }

    // Filter by price range
    filtered = filtered.filter(trip => 
      trip.startingPrice >= filters.priceRange[0] && 
      trip.startingPrice <= filters.priceRange[1]
    );

    // Filter by departure time
    if (filters.departureTime[0] !== 0 || filters.departureTime[1] !== 24) {
      filtered = filtered.filter(trip => {
        const departureHour = new Date(trip.departureTime).getHours();
        return departureHour >= filters.departureTime[0] && departureHour <= filters.departureTime[1];
      });
    }

    // Filter by arrival time
    if (filters.arrivalTime[0] !== 0 || filters.arrivalTime[1] !== 24) {
      filtered = filtered.filter(trip => {
        const arrivalHour = new Date(trip.arrivalTime).getHours();
        return arrivalHour >= filters.arrivalTime[0] && arrivalHour <= filters.arrivalTime[1];
      });
    }

    return filtered;
  }, [searchResults, filters]);

  // Apply sorting to filtered results
  const sortedResults = useMemo(() => {
    const sorted = [...filteredResults];

    switch (sortBy) {
      case 'price_low':
        return sorted.sort((a, b) => a.startingPrice - b.startingPrice);
      case 'price_high':
        return sorted.sort((a, b) => b.startingPrice - a.startingPrice);
      case 'departure_early':
        return sorted.sort((a, b) => new Date(a.departureTime).getTime() - new Date(b.departureTime).getTime());
      case 'departure_late':
        return sorted.sort((a, b) => new Date(b.departureTime).getTime() - new Date(a.departureTime).getTime());
      case 'duration_short':
        return sorted.sort((a, b) => {
          const durationA = parseInt(a.duration.replace(/\D/g, ''));
          const durationB = parseInt(b.duration.replace(/\D/g, ''));
          return durationA - durationB;
        });
      case 'rating_high':
        return sorted.sort((a, b) => b.operator.rating - a.operator.rating);
      default:
        return sorted;
    }
  }, [filteredResults, sortBy]);

  const handleBackToSearch = () => {
    setCurrentStep('search');
  };

  if (isSearching) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Searching for buses...</h2>
          <p className="text-gray-600">Finding the best options for your journey</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full opacity-5 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-full opacity-5 animate-bounce"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-3 animate-spin"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 relative z-10">
        {/* Back Button */}
        <div className="mb-4">
          <button
            onClick={handleBackToSearch}
            className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm border border-purple-300 px-4 py-2 rounded-lg hover:bg-purple-50 hover:border-purple-400 transition-all transform hover:scale-105 shadow-lg text-purple-700 font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Search</span>
          </button>
        </div>

        {/* Search Summary */}
        <div className="mb-6 bg-gradient-to-r from-purple-100 via-pink-100 to-blue-100 p-6 rounded-xl border border-purple-200/50 backdrop-blur-sm transform hover:scale-105 transition-transform duration-300">
          <h1 className="text-2xl font-bold text-gray-900 mb-2 drop-shadow-sm">
            {searchParams.fromCity?.name} → {searchParams.toCity?.name}
          </h1>
          <p className="text-gray-600">
            {formatDate(searchParams.departureDate, 'EEEE, dd MMM yyyy')} • {sortedResults.length} buses found
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <div className={`lg:col-span-1 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-2xl p-6 sticky top-24 border border-white/50 transform hover:scale-105 transition-transform duration-300">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Filters</h3>
                <button 
                  onClick={() => setFilters(defaultFilters)}
                  className="text-sm text-purple-600 hover:text-purple-700 font-medium transform hover:scale-105 transition-transform duration-300"
                >
                  Clear All
                </button>
              </div>

              {/* Bus Type Filter */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Bus Type</h4>
                <div className="space-y-2">
                  {['AC', 'Non-AC', 'Sleeper', 'Semi-Sleeper', 'Seater'].map((type) => (
                    <label key={type} className="flex items-center transform hover:scale-105 transition-transform duration-300">
                      <input
                        type="checkbox"
                        checked={filters.busTypes.includes(type)}
                        onChange={(e) => {
                          const newBusTypes = e.target.checked
                            ? [...filters.busTypes, type]
                            : filters.busTypes.filter(t => t !== type);
                          setFilters({ ...filters, busTypes: newBusTypes });
                        }}
                        className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Price Range</h4>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="3000"
                    value={filters.priceRange[1]}
                    onChange={(e) => {
                      const newMax = parseInt(e.target.value);
                      setFilters({ ...filters, priceRange: [filters.priceRange[0], newMax] });
                    }}
                    className="w-full accent-purple-600"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>₹{filters.priceRange[0]}</span>
                    <span>₹{filters.priceRange[1]}</span>
                  </div>
                </div>
              </div>

              {/* Departure Time */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Departure Time</h4>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'Early Morning', time: '6 AM - 12 PM', range: [6, 12] },
                    { label: 'Afternoon', time: '12 PM - 6 PM', range: [12, 18] },
                    { label: 'Evening', time: '6 PM - 12 AM', range: [18, 24] },
                    { label: 'Night', time: '12 AM - 6 AM', range: [0, 6] },
                  ].map((slot) => (
                    <label key={slot.label} className="flex items-center transform hover:scale-105 transition-transform duration-300">
                      <input
                        type="checkbox"
                        checked={filters.departureTime[0] === slot.range[0] && filters.departureTime[1] === slot.range[1]}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setFilters({ ...filters, departureTime: slot.range as [number, number] });
                          } else {
                            setFilters({ ...filters, departureTime: [0, 24] });
                          }
                        }}
                        className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                      />
                      <div className="ml-2">
                        <div className="text-xs font-medium text-gray-900">{slot.label}</div>
                        <div className="text-xs text-gray-500">{slot.time}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Amenities</h4>
                <div className="space-y-2">
                  {['WiFi', 'Charging Point', 'Blanket', 'Water Bottle', 'GPS Tracking'].map((amenity) => (
                    <label key={amenity} className="flex items-center transform hover:scale-105 transition-transform duration-300">
                      <input
                        type="checkbox"
                        checked={filters.amenities.includes(amenity)}
                        onChange={(e) => {
                          const newAmenities = e.target.checked
                            ? [...filters.amenities, amenity]
                            : filters.amenities.filter(a => a !== amenity);
                          setFilters({ ...filters, amenities: newAmenities });
                        }}
                        className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">{amenity}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Active Filters Summary */}
              {Object.values(filters).some(value => 
                Array.isArray(value) ? value.length > 0 : value !== defaultFilters.priceRange[0] && value !== defaultFilters.priceRange[1]
              ) && (
                <div className="mt-6 pt-4 border-t border-gray-200">
                  <h4 className="font-medium text-gray-900 mb-2">Active Filters</h4>
                  <div className="space-y-1 text-xs text-gray-600">
                    {filters.busTypes.length > 0 && (
                      <div>Bus Types: {filters.busTypes.join(', ')}</div>
                    )}
                    {filters.amenities.length > 0 && (
                      <div>Amenities: {filters.amenities.join(', ')}</div>
                    )}
                    {filters.priceRange[1] !== 3000 && (
                      <div>Max Price: ₹{filters.priceRange[1]}</div>
                    )}
                    {(filters.departureTime[0] !== 0 || filters.departureTime[1] !== 24) && (
                      <div>Departure Time: {filters.departureTime[0]}:00 - {filters.departureTime[1]}:00</div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            {/* Sort and Filter Controls */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden bg-white/80 backdrop-blur-sm border border-purple-300 px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-purple-50 hover:border-purple-400 transition-all transform hover:scale-105 shadow-lg"
                >
                  <Filter className="w-4 h-4" />
                  <span>Filters</span>
                </button>
                
                <div className="relative">
                  <button
                    onClick={() => setShowSortMenu(!showSortMenu)}
                    className="bg-white/80 backdrop-blur-sm border border-purple-300 px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-purple-50 hover:border-purple-400 transition-all transform hover:scale-105 shadow-lg"
                  >
                    <ArrowUpDown className="w-4 h-4" />
                    <span>Sort by: {sortOptions.find(opt => opt.value === sortBy)?.label}</span>
                  </button>
                  
                  {showSortMenu && (
                    <div className="absolute top-full left-0 bg-white/90 backdrop-blur-sm border border-purple-200 rounded-lg shadow-xl z-10 mt-1 min-w-48">
                      {sortOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => {
                            setSortBy(option.value);
                            setShowSortMenu(false);
                          }}
                          className={`w-full text-left px-4 py-2 hover:bg-purple-50 transition-all transform hover:scale-105 ${
                            sortBy === option.value ? 'bg-purple-50 text-purple-600' : 'text-gray-700'
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              <div className="text-sm text-gray-600 bg-white/50 px-3 py-2 rounded-lg backdrop-blur-sm">
                {sortedResults.length} results
              </div>
            </div>

            {/* Trip Cards */}
            <div className="space-y-4">
              {sortedResults.map((trip) => (
                <TripCard key={trip.id} trip={trip} />
              ))}
            </div>

            {sortedResults.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Filter className="w-16 h-16 mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No buses found</h3>
                <p className="text-gray-600">Try adjusting your search criteria or filters</p>
                <button
                  onClick={() => setFilters(defaultFilters)}
                  className="mt-4 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;