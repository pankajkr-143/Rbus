import React, { useState } from 'react';
import { useAppStore } from '../store';
import { mockCities, mockTrips } from '../data/mockData';
import { MapPin, Calendar, Users, ArrowLeftRight, Search } from 'lucide-react';
import { format, addDays } from 'date-fns';

const SearchForm: React.FC = () => {
  const { 
    searchParams, 
    setSearchParams, 
    setSearchResults, 
    setIsSearching, 
    setCurrentStep,
    swapCities 
  } = useAppStore();

  const [showFromSuggestions, setShowFromSuggestions] = useState(false);
  const [showToSuggestions, setShowToSuggestions] = useState(false);
  const [fromQuery, setFromQuery] = useState(searchParams.fromCity?.name || '');
  const [toQuery, setToQuery] = useState(searchParams.toCity?.name || '');

  const handleCitySelect = (city: any, type: 'from' | 'to') => {
    if (type === 'from') {
      setSearchParams({ fromCity: city });
      setFromQuery(city.name);
      setShowFromSuggestions(false);
    } else {
      setSearchParams({ toCity: city });
      setToQuery(city.name);
      setShowToSuggestions(false);
    }
  };

  const handleSearch = async () => {
    if (!searchParams.fromCity || !searchParams.toCity) return;
    
    setIsSearching(true);
    setCurrentStep('results');
    
    // Simulate API call
    setTimeout(() => {
      setSearchResults(mockTrips);
      setIsSearching(false);
    }, 1500);
  };

  const filteredFromCities = mockCities.filter(city =>
    city.name.toLowerCase().includes(fromQuery.toLowerCase())
  );

  const filteredToCities = mockCities.filter(city =>
    city.name.toLowerCase().includes(toQuery.toLowerCase()) &&
    city.id !== searchParams.fromCity?.id
  );

  return (
    <div className="relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden rounded-2xl">
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-20 -left-20 w-32 h-32 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-10 animate-spin"></div>
      </div>

      <div className="bg-gradient-to-br from-white via-blue-50 to-purple-50 rounded-2xl shadow-2xl p-6 md:p-8 border border-white/50 backdrop-blur-sm relative z-10 transform hover:scale-105 transition-all duration-500 hover:shadow-purple-500/25">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-6">
          {/* From City */}
          <div className="relative group">
            <label className="block text-sm font-semibold text-gray-700 mb-2 group-hover:text-purple-600 transition-colors">From</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-500 w-5 h-5 group-hover:scale-110 transition-transform" />
              <input
                type="text"
                value={fromQuery}
                onChange={(e) => {
                  setFromQuery(e.target.value);
                  setShowFromSuggestions(true);
                }}
                onFocus={() => setShowFromSuggestions(true)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all bg-white/80 backdrop-blur-sm group-hover:border-purple-300"
                placeholder="Select departure city"
              />
              
              {showFromSuggestions && filteredFromCities.length > 0 && (
                <div className="absolute top-full left-0 right-0 bg-white border border-purple-200 rounded-lg shadow-xl z-10 mt-1 backdrop-blur-sm">
                  {filteredFromCities.slice(0, 5).map((city) => (
                    <button
                      key={city.id}
                      onClick={() => handleCitySelect(city, 'from')}
                      className="w-full text-left px-4 py-3 hover:bg-purple-50 border-b border-gray-100 last:border-b-0 transition-all hover:scale-105"
                    >
                      <div className="font-medium text-gray-900">{city.name}</div>
                      <div className="text-sm text-gray-500">{city.state}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Swap Button */}
          <div className="hidden md:flex items-end justify-center pb-3">
            <button
              onClick={swapCities}
              className="p-2 border border-gray-300 rounded-lg hover:bg-purple-50 hover:border-purple-300 transition-all transform hover:scale-110 hover:rotate-180 duration-300"
            >
              <ArrowLeftRight className="w-5 h-5 text-gray-600 hover:text-purple-600 transition-colors" />
            </button>
          </div>

          {/* To City */}
          <div className="relative group">
            <label className="block text-sm font-semibold text-gray-700 mb-2 group-hover:text-purple-600 transition-colors">To</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-500 w-5 h-5 group-hover:scale-110 transition-transform" />
              <input
                type="text"
                value={toQuery}
                onChange={(e) => {
                  setToQuery(e.target.value);
                  setShowToSuggestions(true);
                }}
                onFocus={() => setShowToSuggestions(true)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all bg-white/80 backdrop-blur-sm group-hover:border-purple-300"
                placeholder="Select destination city"
              />
              
              {showToSuggestions && filteredToCities.length > 0 && (
                <div className="absolute top-full left-0 right-0 bg-white border border-purple-200 rounded-lg shadow-xl z-10 mt-1 backdrop-blur-sm">
                  {filteredToCities.slice(0, 5).map((city) => (
                    <button
                      key={city.id}
                      onClick={() => handleCitySelect(city, 'to')}
                      className="w-full text-left px-4 py-3 hover:bg-purple-50 border-b border-gray-100 last:border-b-0 transition-all hover:scale-105"
                    >
                      <div className="font-medium text-gray-900">{city.name}</div>
                      <div className="text-sm text-gray-500">{city.state}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Date */}
          <div className="group">
            <label className="block text-sm font-semibold text-gray-700 mb-2 group-hover:text-purple-600 transition-colors">Departure</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-500 w-5 h-5 group-hover:scale-110 transition-transform" />
              <input
                type="date"
                value={format(searchParams.departureDate, 'yyyy-MM-dd')}
                min={format(new Date(), 'yyyy-MM-dd')}
                max={format(addDays(new Date(), 90), 'yyyy-MM-dd')}
                onChange={(e) => setSearchParams({ departureDate: new Date(e.target.value) })}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all bg-white/80 backdrop-blur-sm group-hover:border-purple-300"
              />
            </div>
          </div>

          {/* Search Button */}
          <div className="flex items-end">
            <button
              onClick={handleSearch}
              disabled={!searchParams.fromCity || !searchParams.toCity}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-6 rounded-lg hover:from-purple-700 hover:to-pink-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all font-semibold flex items-center justify-center space-x-2 transform hover:scale-105 hover:shadow-xl shadow-lg"
            >
              <Search className="w-5 h-5" />
              <span>Search Buses</span>
            </button>
          </div>
        </div>

        {/* Quick Date Selection */}
        <div className="flex space-x-2 mt-6">
          {getDateRange(new Date(), 7).map((date, index) => (
            <button
              key={index}
              onClick={() => setSearchParams({ departureDate: date })}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all transform hover:scale-105 ${
                format(date, 'yyyy-MM-dd') === format(searchParams.departureDate, 'yyyy-MM-dd')
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'bg-white/80 text-gray-700 hover:bg-purple-50 hover:border-purple-200 border border-transparent backdrop-blur-sm'
              }`}
            >
              <div>{format(date, 'EEE')}</div>
              <div>{format(date, 'dd MMM')}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const getDateRange = (startDate: Date, days: number) => {
  const dates = [];
  for (let i = 0; i < days; i++) {
    dates.push(addDays(startDate, i));
  }
  return dates;
};

export default SearchForm;