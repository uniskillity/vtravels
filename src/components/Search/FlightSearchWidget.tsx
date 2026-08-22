import React, { useState } from 'react';
import {
  Plane,
  ArrowRightLeft,
  Calendar,
  Users,
  Search,
  Plus,
  Trash2,
  ChevronDown,
  Sparkles,
  ShieldCheck,
  Clock,
  Compass,
  Check
} from 'lucide-react';
import { FlightCabinClass, FlightTripType } from '../../types';

export interface MultiCityLeg {
  id: string;
  from: string;
  to: string;
  date: string;
}

export interface FlightSearchParams {
  tripType: FlightTripType;
  from?: string;
  to?: string;
  departureDate?: string;
  returnDate?: string;
  legs?: MultiCityLeg[];
  adults: number;
  children: number;
  infants: number;
  cabinClass: FlightCabinClass;
  directOnly: boolean;
}

interface FlightSearchWidgetProps {
  onSearch?: (params: FlightSearchParams) => void;
  className?: string;
  defaultTripType?: FlightTripType;
}

const POPULAR_AIRPORTS = [
  { city: 'Islamabad', code: 'ISB', name: 'Islamabad Intl (ISB)', domestic: true },
  { city: 'Skardu', code: 'KDU', name: 'Skardu Intl (KDU)', domestic: true },
  { city: 'Gilgit', code: 'GIL', name: 'Gilgit Airport (GIL)', domestic: true },
  { city: 'Lahore', code: 'LHE', name: 'Allama Iqbal Intl (LHE)', domestic: true },
  { city: 'Karachi', code: 'KHI', name: 'Jinnah Intl (KHI)', domestic: true },
  { city: 'Peshawar', code: 'PEW', name: 'Bacha Khan Intl (PEW)', domestic: true },
  { city: 'Dubai', code: 'DXB', name: 'Dubai Intl (DXB)', domestic: false },
  { city: 'Jeddah', code: 'JED', name: 'King Abdulaziz Intl (JED)', domestic: false },
  { city: 'Doha', code: 'DOH', name: 'Hamad Intl (DOH)', domestic: false },
];

const POPULAR_ROUTES = [
  { from: 'Islamabad (ISB)', to: 'Skardu (KDU)', label: 'ISB ➔ Skardu', tag: 'Most Popular' },
  { from: 'Lahore (LHE)', to: 'Skardu (KDU)', label: 'Lahore ➔ Skardu', tag: 'Direct / 1-Stop' },
  { from: 'Karachi (KHI)', to: 'Skardu (KDU)', label: 'Karachi ➔ Skardu', tag: 'Direct Flight' },
  { from: 'Islamabad (ISB)', to: 'Gilgit (GIL)', label: 'ISB ➔ Gilgit', tag: 'Mountain Flight' },
];

export const FlightSearchWidget: React.FC<FlightSearchWidgetProps> = ({
  onSearch,
  className = '',
  defaultTripType = 'one-way'
}) => {
  const [tripType, setTripType] = useState<FlightTripType>(defaultTripType);
  const [fromCity, setFromCity] = useState('Islamabad (ISB)');
  const [toCity, setToCity] = useState('Skardu (KDU)');

  // Default dates
  const todayStr = new Date().toISOString().split('T')[0];
  const [departureDate, setDepartureDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    return d.toISOString().split('T')[0];
  });
  const [returnDate, setReturnDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 8);
    return d.toISOString().split('T')[0];
  });

  // Passengers
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [cabinClass, setCabinClass] = useState<FlightCabinClass>('Economy');
  const [directOnly, setDirectOnly] = useState(false);
  const [showPassengerModal, setShowPassengerModal] = useState(false);

  // Multi-city legs
  const [multiCityLegs, setMultiCityLegs] = useState<MultiCityLeg[]>([
    {
      id: 'leg-1',
      from: 'Islamabad (ISB)',
      to: 'Skardu (KDU)',
      date: (() => {
        const d = new Date();
        d.setDate(d.getDate() + 3);
        return d.toISOString().split('T')[0];
      })()
    },
    {
      id: 'leg-2',
      from: 'Skardu (KDU)',
      to: 'Gilgit (GIL)',
      date: (() => {
        const d = new Date();
        d.setDate(d.getDate() + 7);
        return d.toISOString().split('T')[0];
      })()
    }
  ]);

  const totalTravellers = adults + children + infants;

  const handleSwapCities = () => {
    const temp = fromCity;
    setFromCity(toCity);
    setToCity(temp);
  };

  const handleAddLeg = () => {
    if (multiCityLegs.length >= 4) return;
    const lastLeg = multiCityLegs[multiCityLegs.length - 1];
    const nextDate = new Date(lastLeg.date);
    nextDate.setDate(nextDate.getDate() + 3);

    const newLeg: MultiCityLeg = {
      id: `leg-${Date.now()}`,
      from: lastLeg.to || 'Skardu (KDU)',
      to: 'Islamabad (ISB)',
      date: nextDate.toISOString().split('T')[0]
    };
    setMultiCityLegs([...multiCityLegs, newLeg]);
  };

  const handleRemoveLeg = (id: string) => {
    if (multiCityLegs.length <= 2) return;
    setMultiCityLegs(multiCityLegs.filter((leg) => leg.id !== id));
  };

  const handleLegChange = (id: string, field: keyof MultiCityLeg, value: string) => {
    setMultiCityLegs(
      multiCityLegs.map((leg) => (leg.id === id ? { ...leg, [field]: value } : leg))
    );
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const searchParams: FlightSearchParams = {
      tripType,
      adults,
      children,
      infants,
      cabinClass,
      directOnly,
      ...(tripType === 'multi-city'
        ? { legs: multiCityLegs }
        : {
            from: fromCity,
            to: toCity,
            departureDate,
            returnDate: tripType === 'return' ? returnDate : undefined
          })
    };

    if (onSearch) {
      onSearch(searchParams);
    } else {
      // Default to navigating to flight search query or airline tickets page
      const q = new URLSearchParams({
        tripType,
        adults: String(adults),
        children: String(children),
        infants: String(infants),
        cabin: cabinClass,
        directOnly: String(directOnly)
      });

      if (tripType === 'multi-city') {
        q.set('multiCity', JSON.stringify(multiCityLegs));
      } else {
        q.set('from', fromCity);
        q.set('to', toCity);
        q.set('date', departureDate);
        if (tripType === 'return') {
          q.set('returnDate', returnDate);
        }
      }

      window.location.href = `/airline-tickets?${q.toString()}`;
    }
  };

  return (
    <div
      id="flight-search-widget"
      className={`w-full max-w-5xl mx-auto bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-[#E5D9C3] overflow-hidden transition-all ${className}`}
    >
      {/* Widget Header with Trip Types & Passenger Selection */}
      <div className="bg-[#2A342B] px-4 sm:px-8 py-3.5 sm:py-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#3D4A3E]">
        {/* Left: Trip Type Radio Group */}
        <div className="flex items-center flex-wrap gap-1.5 sm:gap-2">
          {[
            { id: 'one-way', label: 'One Way' },
            { id: 'return', label: 'Return' },
            { id: 'multi-city', label: 'Multi-City' }
          ].map((type) => {
            const isSelected = tripType === type.id;
            return (
              <button
                key={type.id}
                type="button"
                id={`flight-type-${type.id}`}
                onClick={() => setTripType(type.id as FlightTripType)}
                className={`flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all ${
                  isSelected
                    ? 'bg-[#D97706] text-white shadow-md shadow-[#D97706]/30'
                    : 'bg-[#3D4A3E]/60 text-[#E5D9C3] hover:bg-[#3D4A3E] hover:text-white'
                }`}
              >
                <div
                  className={`w-2 h-2 rounded-full border ${
                    isSelected ? 'bg-white border-white' : 'border-[#E5D9C3]/60'
                  }`}
                />
                <span>{type.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right: Travellers & Cabin Class Dropdown Button */}
        <div className="relative">
          <button
            type="button"
            id="flight-traveller-cabin-btn"
            onClick={() => setShowPassengerModal(!showPassengerModal)}
            className="flex items-center gap-2 px-3.5 py-1.5 sm:py-2 rounded-xl bg-[#3D4A3E] hover:bg-[#4A5A4B] text-[#FDFCF9] text-xs sm:text-sm font-semibold border border-[#E5D9C3]/30 transition shadow-xs"
          >
            <Users className="w-4 h-4 text-[#D97706]" />
            <span>
              {totalTravellers} Traveller{totalTravellers > 1 ? 's' : ''}
            </span>
            <span className="text-[#E5D9C3]/40">•</span>
            <span className="text-[#FDFCF9] font-bold">{cabinClass}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-[#E5D9C3] transition-transform ${
                showPassengerModal ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* Passenger & Cabin Selection Popover */}
          {showPassengerModal && (
            <div
              id="flight-passengers-popover"
              className="absolute right-0 top-full mt-2 w-[calc(100vw-2rem)] max-w-xs sm:max-w-sm bg-white rounded-2xl shadow-2xl border border-[#E5D9C3] p-4 sm:p-5 z-50 animate-in fade-in zoom-in-95 duration-150 text-[#2D2D2D]"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#E5D9C3]/60">
                <span className="text-xs font-bold uppercase tracking-wider text-[#3D4A3E]">
                  Travellers & Cabin
                </span>
                <span className="text-[11px] font-semibold text-[#8D867C]">Max 9 Travellers</span>
              </div>

              {/* Adults Counter */}
              <div className="py-3.5 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-[#2D2D2D]">Adults</p>
                    <p className="text-[11px] text-[#8D867C]">12+ years</p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      disabled={adults <= 1}
                      onClick={() => setAdults(Math.max(1, adults - 1))}
                      className="w-8 h-8 rounded-lg border border-[#E5D9C3] bg-[#F2EDE4] hover:bg-[#E5D9C3] text-[#3D4A3E] flex items-center justify-center text-xs font-bold disabled:opacity-40 transition"
                    >
                      -
                    </button>
                    <span className="w-5 text-center text-xs font-bold text-[#3D4A3E]">
                      {adults}
                    </span>
                    <button
                      type="button"
                      disabled={totalTravellers >= 9}
                      onClick={() => setAdults(adults + 1)}
                      className="w-8 h-8 rounded-lg border border-[#E5D9C3] bg-[#F2EDE4] hover:bg-[#E5D9C3] text-[#3D4A3E] flex items-center justify-center text-xs font-bold disabled:opacity-40 transition"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Children Counter */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-[#2D2D2D]">Children</p>
                    <p className="text-[11px] text-[#8D867C]">2 - 11 years</p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      disabled={children <= 0}
                      onClick={() => setChildren(Math.max(0, children - 1))}
                      className="w-8 h-8 rounded-lg border border-[#E5D9C3] bg-[#F2EDE4] hover:bg-[#E5D9C3] text-[#3D4A3E] flex items-center justify-center text-xs font-bold disabled:opacity-40 transition"
                    >
                      -
                    </button>
                    <span className="w-5 text-center text-xs font-bold text-[#3D4A3E]">
                      {children}
                    </span>
                    <button
                      type="button"
                      disabled={totalTravellers >= 9}
                      onClick={() => setChildren(children + 1)}
                      className="w-8 h-8 rounded-lg border border-[#E5D9C3] bg-[#F2EDE4] hover:bg-[#E5D9C3] text-[#3D4A3E] flex items-center justify-center text-xs font-bold disabled:opacity-40 transition"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Infants Counter */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-[#2D2D2D]">Infants</p>
                    <p className="text-[11px] text-[#8D867C]">Under 2 years (on lap)</p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      disabled={infants <= 0}
                      onClick={() => setInfants(Math.max(0, infants - 1))}
                      className="w-8 h-8 rounded-lg border border-[#E5D9C3] bg-[#F2EDE4] hover:bg-[#E5D9C3] text-[#3D4A3E] flex items-center justify-center text-xs font-bold disabled:opacity-40 transition"
                    >
                      -
                    </button>
                    <span className="w-5 text-center text-xs font-bold text-[#3D4A3E]">
                      {infants}
                    </span>
                    <button
                      type="button"
                      disabled={infants >= adults || totalTravellers >= 9}
                      onClick={() => setInfants(infants + 1)}
                      className="w-8 h-8 rounded-lg border border-[#E5D9C3] bg-[#F2EDE4] hover:bg-[#E5D9C3] text-[#3D4A3E] flex items-center justify-center text-xs font-bold disabled:opacity-40 transition"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Cabin Class Radio Options */}
              <div className="pt-3 border-t border-[#E5D9C3]/60 space-y-2">
                <label className="block text-xs font-bold text-[#3D4A3E]">Cabin Class</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['Economy', 'Premium Economy', 'Business', 'First'] as FlightCabinClass[]).map(
                    (cls) => (
                      <button
                        key={cls}
                        type="button"
                        onClick={() => setCabinClass(cls)}
                        className={`px-2.5 py-2 rounded-xl text-xs font-bold text-left transition border ${
                          cabinClass === cls
                            ? 'bg-[#3D4A3E] text-white border-[#3D4A3E]'
                            : 'bg-[#F2EDE4]/60 text-[#2D2D2D] border-[#E5D9C3] hover:bg-[#F2EDE4]'
                        }`}
                      >
                        {cls}
                      </button>
                    )
                  )}
                </div>
              </div>

              <button
                type="button"
                id="flight-passenger-done-btn"
                onClick={() => setShowPassengerModal(false)}
                className="w-full mt-4 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition shadow-md"
              >
                Apply & Close
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Search Form Body */}
      <form onSubmit={handleSearchSubmit} className="p-4 sm:p-7 space-y-6">
        {/* ONE-WAY & RETURN INTERFACE */}
        {tripType !== 'multi-city' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end">
            {/* Origin City */}
            <div className={tripType === 'return' ? 'sm:col-span-1 lg:col-span-3' : 'sm:col-span-1 lg:col-span-4'}>
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                Flying From
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#D97706]">
                  <Plane className="w-4 h-4 rotate-45" />
                </div>
                <input
                  type="text"
                  id="flight-search-from"
                  value={fromCity}
                  onChange={(e) => setFromCity(e.target.value)}
                  placeholder="City or Airport (e.g. ISB)"
                  className="w-full pl-10 pr-3 py-3.5 rounded-xl border border-[#E5D9C3] bg-[#FDFCF9] font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#3D4A3E] focus:border-transparent outline-none transition"
                  required
                />
              </div>
            </div>

            {/* Quick Swap Button */}
            <div className="col-span-1 sm:col-span-2 lg:col-span-1 flex justify-center items-center -my-1 sm:-my-1 lg:my-0 lg:pb-1">
              <button
                type="button"
                id="flight-search-swap-btn"
                onClick={handleSwapCities}
                title="Swap departure and arrival destinations"
                className="w-10 h-10 rounded-full border border-[#E5D9C3] bg-[#F2EDE4] hover:bg-[#3D4A3E] hover:text-white text-[#3D4A3E] shadow-xs flex items-center justify-center transition-all hover:scale-105"
              >
                <ArrowRightLeft className="w-4 h-4 rotate-90 lg:rotate-0" />
              </button>
            </div>

            {/* Destination City */}
            <div className={tripType === 'return' ? 'sm:col-span-1 lg:col-span-3' : 'sm:col-span-1 lg:col-span-4'}>
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                Flying To
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#3D4A3E]">
                  <Plane className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  id="flight-search-to"
                  value={toCity}
                  onChange={(e) => setToCity(e.target.value)}
                  placeholder="City or Airport (e.g. KDU)"
                  className="w-full pl-10 pr-3 py-3.5 rounded-xl border border-[#E5D9C3] bg-[#FDFCF9] font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#3D4A3E] focus:border-transparent outline-none transition"
                  required
                />
              </div>
            </div>

            {/* Departure Date */}
            <div className={tripType === 'return' ? 'sm:col-span-1 lg:col-span-2' : 'sm:col-span-2 lg:col-span-3'}>
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                Departure Date
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#3D4A3E]">
                  <Calendar className="w-4 h-4" />
                </div>
                <input
                  type="date"
                  id="flight-departure-date"
                  value={departureDate}
                  min={todayStr}
                  onChange={(e) => {
                    setDepartureDate(e.target.value);
                    if (returnDate < e.target.value) {
                      setReturnDate(e.target.value);
                    }
                  }}
                  className="w-full pl-10 pr-3 py-3.5 rounded-xl border border-[#E5D9C3] bg-[#FDFCF9] font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#3D4A3E] focus:border-transparent outline-none transition"
                  required
                />
              </div>
            </div>

            {/* Return Date (Visible on Return trip type) */}
            {tripType === 'return' && (
              <div className="sm:col-span-1 lg:col-span-3">
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                  Return Date
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#D97706]">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <input
                    type="date"
                    id="flight-return-date"
                    value={returnDate}
                    min={departureDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="w-full pl-10 pr-3 py-3.5 rounded-xl border border-[#E5D9C3] bg-[#FDFCF9] font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#3D4A3E] focus:border-transparent outline-none transition"
                    required
                  />
                </div>
              </div>
            )}
          </div>
        ) : (
          /* MULTI-CITY BUILDER INTERFACE */
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#E5D9C3]/60">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#D97706]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#3D4A3E]">
                  Multi-City Itinerary Legs ({multiCityLegs.length} Flights)
                </span>
              </div>
              <span className="text-xs text-[#8D867C]">Custom flight paths across Northern & International hubs</span>
            </div>

            {multiCityLegs.map((leg, index) => (
              <div
                key={leg.id}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 p-4 rounded-2xl bg-[#F2EDE4]/60 border border-[#E5D9C3] items-center relative"
              >
                <div className="lg:col-span-1 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#3D4A3E] text-white flex items-center justify-center text-xs font-bold">
                    {index + 1}
                  </span>
                  <span className="text-xs font-bold text-[#3D4A3E] lg:hidden">Flight {index + 1}</span>
                </div>

                <div className="sm:col-span-1 lg:col-span-4">
                  <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                    From
                  </label>
                  <input
                    type="text"
                    value={leg.from}
                    onChange={(e) => handleLegChange(leg.id, 'from', e.target.value)}
                    placeholder="Origin (e.g. Islamabad)"
                    className="w-full px-3 py-2.5 rounded-xl border border-[#E5D9C3] bg-white font-bold text-xs text-[#2D2D2D] focus:ring-1 focus:ring-[#3D4A3E]"
                    required
                  />
                </div>

                <div className="sm:col-span-1 lg:col-span-4">
                  <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                    To
                  </label>
                  <input
                    type="text"
                    value={leg.to}
                    onChange={(e) => handleLegChange(leg.id, 'to', e.target.value)}
                    placeholder="Destination (e.g. Skardu)"
                    className="w-full px-3 py-2.5 rounded-xl border border-[#E5D9C3] bg-white font-bold text-xs text-[#2D2D2D] focus:ring-1 focus:ring-[#3D4A3E]"
                    required
                  />
                </div>

                <div className="sm:col-span-1 lg:col-span-2">
                  <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    value={leg.date}
                    min={todayStr}
                    onChange={(e) => handleLegChange(leg.id, 'date', e.target.value)}
                    className="w-full px-2.5 py-2.5 rounded-xl border border-[#E5D9C3] bg-white font-bold text-xs text-[#2D2D2D] focus:ring-1 focus:ring-[#3D4A3E]"
                    required
                  />
                </div>

                <div className="sm:col-span-1 lg:col-span-1 flex justify-end">
                  {multiCityLegs.length > 2 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveLeg(leg.id)}
                      className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition"
                      title="Remove Flight Leg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}

            {multiCityLegs.length < 4 && (
              <button
                type="button"
                id="add-flight-leg-btn"
                onClick={handleAddLeg}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-dashed border-[#3D4A3E] text-[#3D4A3E] hover:bg-[#F2EDE4] font-bold text-xs transition"
              >
                <Plus className="w-4 h-4" /> Add Another Flight Leg (Up to 4)
              </button>
            )}
          </div>
        )}

        {/* Popular Quick Route Selectors */}
        <div className="pt-2 border-t border-[#E5D9C3]/60 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-extrabold text-[#8D867C] uppercase tracking-wider text-[10px]">
            Popular Direct Routes:
          </span>
          {POPULAR_ROUTES.map((route, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setFromCity(route.from);
                setToCity(route.to);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F2EDE4] hover:bg-[#E5D9C3] text-[#3D4A3E] font-semibold transition"
            >
              <span>{route.label}</span>
              <span className="text-[10px] bg-[#D97706]/15 text-[#B45309] font-bold px-1.5 py-0.2 rounded">
                {route.tag}
              </span>
            </button>
          ))}
        </div>

        {/* Bottom Bar: Direct Flight Checkbox & Search Action Button */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
          <label className="flex items-center gap-2 text-xs font-semibold text-[#3D4A3E] cursor-pointer select-none">
            <input
              type="checkbox"
              id="flight-direct-only-checkbox"
              checked={directOnly}
              onChange={(e) => setDirectOnly(e.target.checked)}
              className="w-4 h-4 rounded text-[#D97706] focus:ring-[#D97706] border-[#E5D9C3] accent-[#D97706]"
            />
            <span>Search direct non-stop flights only (Islamabad ↔ Skardu / Gilgit)</span>
          </label>

          <button
            type="submit"
            id="flight-search-submit-btn"
            className="w-full sm:w-auto px-8 py-3.5 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl shadow-lg shadow-[#D97706]/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 uppercase text-xs tracking-wider min-h-[44px]"
          >
            <Search className="w-4 h-4" />
            <span>Search Flight Deals</span>
          </button>
        </div>
      </form>

      {/* Trust Guarantee Footer Bar */}
      <div className="bg-[#F2EDE4] px-5 sm:px-8 py-3 border-t border-[#E5D9C3] flex flex-wrap items-center justify-between text-xs text-[#8D867C] gap-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#3D4A3E]" />
          <span>Official ticketing partner for PIA, Airblue, SereneAir & Fly Jinnah</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-[#D97706]" /> Instant PNR Generation
          </span>
          <span className="flex items-center gap-1">
            <Check className="w-3.5 h-3.5 text-[#3D4A3E]" /> 24/7 Desk at Gamba Skardu
          </span>
        </div>
      </div>
    </div>
  );
};
