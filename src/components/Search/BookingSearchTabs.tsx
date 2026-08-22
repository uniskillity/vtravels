import React, { useState } from 'react';
import {
  Plane,
  Bus,
  Building,
  Car,
  Compass,
  FileText,
  ArrowRightLeft,
  Calendar,
  Users,
  Search,
  Check,
  ShieldCheck,
  Sparkles,
  MapPin,
  Clock,
  ChevronDown,
  Plus,
  Trash2,
  PhoneCall,
  BedDouble,
  CarTaxiFront,
  Flame,
  ExternalLink
} from 'lucide-react';
import { FlightCabinClass, FlightTripType } from '../../types';

export const GOOGLE_FLIGHT_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdUFPouNoiypBo8sTesugBspe_KnePnmUC6ph6JkoZ7r-WQYQ/viewform?pli=1';

export interface MultiCityLeg {
  id: string;
  from: string;
  to: string;
  date: string;
}

export interface BookingSearchTabsProps {
  initialTab?: 'flights' | 'buses' | 'hotels' | 'transport' | 'tours' | 'visas';
  className?: string;
  onSearchFlights?: (params: any) => void;
  onSearchBuses?: (params: any) => void;
  onSearchHotels?: (params: any) => void;
  onSearchTransport?: (params: any) => void;
  onSearchTours?: (params: any) => void;
}

const POPULAR_FLIGHT_ROUTES = [
  { from: 'Islamabad (ISB)', to: 'Skardu (KDU)', label: 'ISB ➔ Skardu', tag: 'Direct Daily' },
  { from: 'Lahore (LHE)', to: 'Skardu (KDU)', label: 'Lahore ➔ Skardu', tag: 'Direct / 1-Stop' },
  { from: 'Karachi (KHI)', to: 'Skardu (KDU)', label: 'Karachi ➔ Skardu', tag: 'Direct Flight' },
  { from: 'Islamabad (ISB)', to: 'Gilgit (GIL)', label: 'ISB ➔ Gilgit', tag: 'Scenic ATR' },
];

const POPULAR_BUS_HUBS = [
  { from: 'Rawalpindi / Islamabad', to: 'Skardu (Gamba / Yadgar)', label: 'RWP ➔ Skardu', tag: 'Sleeper Coach' },
  { from: 'Lahore (Kalma Chowk)', to: 'Skardu Direct', label: 'Lahore ➔ Skardu', tag: 'VIP 2x1' },
  { from: 'Rawalpindi / Islamabad', to: 'Gilgit (Jutial Stand)', label: 'RWP ➔ Gilgit', tag: 'Faisal Movers' },
  { from: 'Karachi (Sohrab Goth)', to: 'Rawalpindi / Islamabad', label: 'Karachi ➔ RWP', tag: 'Executive AC' },
];

const POPULAR_HOTEL_LOCATIONS = [
  'Skardu City & Airport Road',
  'Shangrila Resort (Lower Kachura)',
  'Serena Shigar Fort (Shigar Valley)',
  'Serena Khaplu Palace (Ghanche)',
  'Hunza Valley (Karimabad / Eagle Nest)',
  'Attabad Lake Luxus / Glamping',
  'Fairy Meadows Alpine Huts',
  'Gilgit Serena & Riverview'
];

export const BookingSearchTabs: React.FC<BookingSearchTabsProps> = ({
  initialTab = 'flights',
  className = '',
  onSearchFlights,
  onSearchBuses,
  onSearchHotels,
  onSearchTransport,
  onSearchTours
}) => {
  const [activeTab, setActiveTab] = useState<'flights' | 'buses' | 'hotels' | 'transport' | 'tours' | 'visas'>(initialTab);

  // Common Dates
  const todayStr = new Date().toISOString().split('T')[0];
  const defaultDepartureDate = (() => {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    return d.toISOString().split('T')[0];
  })();
  const defaultReturnDate = (() => {
    const d = new Date();
    d.setDate(d.getDate() + 8);
    return d.toISOString().split('T')[0];
  })();

  // 1. FLIGHT STATE
  const [flightTripType, setFlightTripType] = useState<FlightTripType>('one-way');
  const [flightFrom, setFlightFrom] = useState('Islamabad (ISB)');
  const [flightTo, setFlightTo] = useState('Skardu (KDU)');
  const [flightDate, setFlightDate] = useState(defaultDepartureDate);
  const [flightReturnDate, setFlightReturnDate] = useState(defaultReturnDate);
  const [flightAdults, setFlightAdults] = useState(1);
  const [flightChildren, setFlightChildren] = useState(0);
  const [flightInfants, setFlightInfants] = useState(0);
  const [flightCabin, setFlightCabin] = useState<FlightCabinClass>('Economy');
  const [flightDirectOnly, setFlightDirectOnly] = useState(false);
  const [showFlightPassengerModal, setShowFlightPassengerModal] = useState(false);
  const [multiCityLegs, setMultiCityLegs] = useState<MultiCityLeg[]>([
    { id: 'leg-1', from: 'Islamabad (ISB)', to: 'Skardu (KDU)', date: defaultDepartureDate },
    { id: 'leg-2', from: 'Skardu (KDU)', to: 'Gilgit (GIL)', date: defaultReturnDate }
  ]);

  // 2. BUS STATE
  const [busFrom, setBusFrom] = useState('Rawalpindi / Islamabad');
  const [busTo, setBusTo] = useState('Skardu (Gamba / Yadgar)');
  const [busDate, setBusDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [busTripType, setBusTripType] = useState<'one-way' | 'return'>('one-way');
  const [busReturnDate, setBusReturnDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 6);
    return d.toISOString().split('T')[0];
  });
  const [busSeats, setBusSeats] = useState(1);
  const [busClass, setBusClass] = useState('Luxury Sleeper (Bed)');

  // 3. HOTEL STATE
  const [hotelLocation, setHotelLocation] = useState('Skardu City & Airport Road');
  const [hotelCheckIn, setHotelCheckIn] = useState(defaultDepartureDate);
  const [hotelCheckOut, setHotelCheckOut] = useState(defaultReturnDate);
  const [hotelRooms, setHotelRooms] = useState(1);
  const [hotelAdults, setHotelAdults] = useState(2);
  const [hotelChildren, setHotelChildren] = useState(0);
  const [hotelCategory, setHotelCategory] = useState('4 Star Luxury Resort');
  const [showHotelGuestsModal, setShowHotelGuestsModal] = useState(false);

  // 4. TRANSPORT / 4x4 STATE
  const [transportType, setTransportType] = useState('Toyota Prado 4x4 (TX / TZ)');
  const [transportPickup, setTransportPickup] = useState('Skardu Airport (KDU)');
  const [transportDropoff, setTransportDropoff] = useState('Skardu Valley & Deosai');
  const [transportDate, setTransportDate] = useState(defaultDepartureDate);
  const [transportDays, setTransportDays] = useState(5);
  const [transportWithDriver, setTransportWithDriver] = useState(true);

  // 5. TOURS STATE
  const [tourDestination, setTourDestination] = useState('Skardu');
  const [tourDuration, setTourDuration] = useState('5-7');
  const [tourStyle, setTourStyle] = useState('Family & Honeymoon Private');
  const [tourTravelers, setTourTravelers] = useState(2);

  // Swappers
  const swapFlightCities = () => {
    const temp = flightFrom;
    setFlightFrom(flightTo);
    setFlightTo(temp);
  };

  const swapBusCities = () => {
    const temp = busFrom;
    setBusFrom(busTo);
    setBusTo(temp);
  };

  // Multi-city helpers
  const handleAddLeg = () => {
    if (multiCityLegs.length >= 4) return;
    const last = multiCityLegs[multiCityLegs.length - 1];
    const nextD = new Date(last.date);
    nextD.setDate(nextD.getDate() + 3);
    const newLeg: MultiCityLeg = {
      id: `leg-${Date.now()}`,
      from: last.to || 'Skardu (KDU)',
      to: 'Islamabad (ISB)',
      date: nextD.toISOString().split('T')[0]
    };
    setMultiCityLegs([...multiCityLegs, newLeg]);
  };

  const handleRemoveLeg = (id: string) => {
    if (multiCityLegs.length <= 2) return;
    setMultiCityLegs(multiCityLegs.filter((l) => l.id !== id));
  };

  const handleLegChange = (id: string, field: keyof MultiCityLeg, val: string) => {
    setMultiCityLegs(multiCityLegs.map((l) => (l.id === id ? { ...l, [field]: val } : l)));
  };

  // Submissions
  const handleFlightSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchFlights) {
      onSearchFlights({
        tripType: flightTripType,
        from: flightFrom,
        to: flightTo,
        departureDate: flightDate,
        returnDate: flightTripType === 'return' ? flightReturnDate : undefined,
        multiCityLegs: flightTripType === 'multi-city' ? multiCityLegs : undefined,
        adults: flightAdults,
        children: flightChildren,
        infants: flightInfants,
        cabin: flightCabin,
        directOnly: flightDirectOnly
      });
    } else {
      const q = new URLSearchParams({
        tripType: flightTripType,
        from: flightFrom,
        to: flightTo,
        date: flightDate,
        adults: String(flightAdults),
        children: String(flightChildren),
        infants: String(flightInfants),
        cabin: flightCabin,
        directOnly: String(flightDirectOnly)
      });
      if (flightTripType === 'return') q.set('returnDate', flightReturnDate);
      if (flightTripType === 'multi-city') q.set('multiCity', JSON.stringify(multiCityLegs));
      window.location.href = `/airline-tickets?${q.toString()}`;
    }
  };

  const handleBusSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchBuses) {
      onSearchBuses({
        from: busFrom,
        to: busTo,
        date: busDate,
        returnDate: busTripType === 'return' ? busReturnDate : undefined,
        seats: busSeats,
        busClass
      });
    } else {
      const q = new URLSearchParams({
        from: busFrom,
        to: busTo,
        date: busDate,
        seats: String(busSeats),
        class: busClass
      });
      if (busTripType === 'return') q.set('returnDate', busReturnDate);
      window.location.href = `/transport?mode=bus&${q.toString()}`;
    }
  };

  const handleHotelSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchHotels) {
      onSearchHotels({
        location: hotelLocation,
        checkIn: hotelCheckIn,
        checkOut: hotelCheckOut,
        rooms: hotelRooms,
        adults: hotelAdults,
        children: hotelChildren,
        category: hotelCategory
      });
    } else {
      const q = new URLSearchParams({
        location: hotelLocation,
        checkIn: hotelCheckIn,
        checkOut: hotelCheckOut,
        rooms: String(hotelRooms),
        adults: String(hotelAdults),
        category: hotelCategory
      });
      window.location.href = `/hotels?${q.toString()}`;
    }
  };

  const handleTransportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchTransport) {
      onSearchTransport({
        vehicleType: transportType,
        pickup: transportPickup,
        dropoff: transportDropoff,
        date: transportDate,
        days: transportDays,
        withDriver: transportWithDriver
      });
    } else {
      const q = new URLSearchParams({
        vehicle: transportType,
        pickup: transportPickup,
        dropoff: transportDropoff,
        date: transportDate,
        days: String(transportDays)
      });
      window.location.href = `/transport?${q.toString()}`;
    }
  };

  const handleTourSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchTours) {
      onSearchTours({
        destination: tourDestination,
        duration: tourDuration,
        style: tourStyle,
        travelers: tourTravelers
      });
    } else {
      const q = new URLSearchParams({
        destination: tourDestination,
        duration: tourDuration,
        style: tourStyle
      });
      window.location.href = `/tours?${q.toString()}`;
    }
  };

  const totalFlightTravellers = flightAdults + flightChildren + flightInfants;
  const totalHotelGuests = hotelAdults + hotelChildren;

  return (
    <div
      id="unified-booking-search-engine"
      className={`w-full max-w-5xl mx-auto bg-[#FDFCF9] rounded-2xl sm:rounded-3xl shadow-2xl border border-[#E5D9C3] overflow-hidden transition-all ${className}`}
    >
      {/* Category Navigation Bar - Full Responsive Scroll on Mobile */}
      <div className="bg-[#2A342B] border-b border-[#3D4A3E] px-3 sm:px-4 py-2.5">
        <div className="flex items-center space-x-1.5 sm:space-x-2 overflow-x-auto scrollbar-none py-1 -mx-1 px-1">
          {/* FLIGHTS */}
          <button
            type="button"
            id="tab-btn-flights"
            onClick={() => setActiveTab('flights')}
            className={`flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all shrink-0 min-h-[40px] ${
              activeTab === 'flights'
                ? 'bg-[#D97706] text-white shadow-md shadow-[#D97706]/30'
                : 'text-[#E5D9C3] hover:text-white hover:bg-[#3D4A3E]'
            }`}
          >
            <Plane className="w-4 h-4 shrink-0" />
            <span>Flight Tickets</span>
            <span className="hidden md:inline-block text-[9px] uppercase font-extrabold px-1.5 py-0.2 rounded bg-white/20 text-white">
              Fastest
            </span>
          </button>

          {/* BUSES */}
          <button
            type="button"
            id="tab-btn-buses"
            onClick={() => setActiveTab('buses')}
            className={`flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all shrink-0 min-h-[40px] ${
              activeTab === 'buses'
                ? 'bg-[#D97706] text-white shadow-md shadow-[#D97706]/30'
                : 'text-[#E5D9C3] hover:text-white hover:bg-[#3D4A3E]'
            }`}
          >
            <Bus className="w-4 h-4 shrink-0" />
            <span>Sleeper Buses</span>
            <span className="hidden md:inline-block text-[9px] uppercase font-extrabold px-1.5 py-0.2 rounded bg-white/20 text-white">
              Economy
            </span>
          </button>

          {/* HOTELS */}
          <button
            type="button"
            id="tab-btn-hotels"
            onClick={() => setActiveTab('hotels')}
            className={`flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all shrink-0 min-h-[40px] ${
              activeTab === 'hotels'
                ? 'bg-[#D97706] text-white shadow-md shadow-[#D97706]/30'
                : 'text-[#E5D9C3] hover:text-white hover:bg-[#3D4A3E]'
            }`}
          >
            <Building className="w-4 h-4 shrink-0" />
            <span>Hotels & Resorts</span>
          </button>

          {/* 4X4 TRANSPORT */}
          <button
            type="button"
            id="tab-btn-transport"
            onClick={() => setActiveTab('transport')}
            className={`flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all shrink-0 min-h-[40px] ${
              activeTab === 'transport'
                ? 'bg-[#D97706] text-white shadow-md shadow-[#D97706]/30'
                : 'text-[#E5D9C3] hover:text-white hover:bg-[#3D4A3E]'
            }`}
          >
            <Car className="w-4 h-4 shrink-0" />
            <span>4x4 Rentals</span>
          </button>

          {/* TOURS */}
          <button
            type="button"
            id="tab-btn-tours"
            onClick={() => setActiveTab('tours')}
            className={`flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all shrink-0 min-h-[40px] ${
              activeTab === 'tours'
                ? 'bg-[#D97706] text-white shadow-md shadow-[#D97706]/30'
                : 'text-[#E5D9C3] hover:text-white hover:bg-[#3D4A3E]'
            }`}
          >
            <Compass className="w-4 h-4 shrink-0" />
            <span>Tour Packages</span>
          </button>

          {/* VISAS */}
          <button
            type="button"
            id="tab-btn-visas"
            onClick={() => setActiveTab('visas')}
            className={`flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all shrink-0 min-h-[40px] ${
              activeTab === 'visas'
                ? 'bg-[#D97706] text-white shadow-md shadow-[#D97706]/30'
                : 'text-[#E5D9C3] hover:text-white hover:bg-[#3D4A3E]'
            }`}
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span>E-Visas</span>
          </button>
        </div>
      </div>

      {/* ================= 1. FLIGHTS ENGINE ================= */}
      {activeTab === 'flights' && (
        <div>
          {/* Sub Header: Trip Type & Passenger Selectors */}
          <div className="bg-[#3D4A3E] px-4 sm:px-7 py-3 flex flex-wrap items-center justify-between gap-3 text-white">
            <div className="flex items-center flex-wrap gap-1.5 sm:gap-2">
              {(['one-way', 'return', 'multi-city'] as FlightTripType[]).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFlightTripType(type)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition capitalize ${
                    flightTripType === type
                      ? 'bg-[#D97706] text-white shadow-xs'
                      : 'bg-[#2A342B]/80 text-[#E5D9C3] hover:text-white'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full border ${
                      flightTripType === type ? 'bg-white border-white' : 'border-[#E5D9C3]/50'
                    }`}
                  />
                  <span>{type.replace('-', ' ')}</span>
                </button>
              ))}
            </div>

            {/* Passenger / Cabin Dropdown Button */}
            <div className="relative">
              <button
                type="button"
                id="flight-passenger-btn"
                onClick={() => setShowFlightPassengerModal(!showFlightPassengerModal)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#2A342B] hover:bg-[#202721] text-xs font-semibold text-[#FDFCF9] border border-[#E5D9C3]/30 transition"
              >
                <Users className="w-3.5 h-3.5 text-[#D97706]" />
                <span>
                  {totalFlightTravellers} Traveller{totalFlightTravellers > 1 ? 's' : ''}
                </span>
                <span className="text-[#E5D9C3]/40">•</span>
                <span className="font-bold text-[#D97706]">{flightCabin}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    showFlightPassengerModal ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {showFlightPassengerModal && (
                <div className="absolute right-0 top-full mt-2 w-[calc(100vw-2rem)] max-w-xs sm:max-w-sm bg-white rounded-2xl shadow-2xl border border-[#E5D9C3] p-4 z-50 animate-in fade-in zoom-in-95 duration-150 text-[#2D2D2D]">
                  <div className="flex items-center justify-between pb-2 border-b border-[#E5D9C3]">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#3D4A3E]">
                      Passengers & Class
                    </span>
                    <span className="text-[11px] text-[#8D867C]">Max 9 Travellers</span>
                  </div>

                  <div className="py-3 space-y-3">
                    {/* Adults */}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-[#2D2D2D]">Adults</p>
                        <p className="text-[11px] text-[#8D867C]">12+ years</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={flightAdults <= 1}
                          onClick={() => setFlightAdults(Math.max(1, flightAdults - 1))}
                          className="w-8 h-8 rounded-lg border border-[#E5D9C3] bg-[#F2EDE4] text-xs font-bold disabled:opacity-30 flex items-center justify-center"
                        >
                          -
                        </button>
                        <span className="w-5 text-center text-xs font-bold">{flightAdults}</span>
                        <button
                          type="button"
                          disabled={totalFlightTravellers >= 9}
                          onClick={() => setFlightAdults(flightAdults + 1)}
                          className="w-8 h-8 rounded-lg border border-[#E5D9C3] bg-[#F2EDE4] text-xs font-bold flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Children */}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-[#2D2D2D]">Children</p>
                        <p className="text-[11px] text-[#8D867C]">2 - 11 years</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={flightChildren <= 0}
                          onClick={() => setFlightChildren(Math.max(0, flightChildren - 1))}
                          className="w-8 h-8 rounded-lg border border-[#E5D9C3] bg-[#F2EDE4] text-xs font-bold disabled:opacity-30 flex items-center justify-center"
                        >
                          -
                        </button>
                        <span className="w-5 text-center text-xs font-bold">{flightChildren}</span>
                        <button
                          type="button"
                          disabled={totalFlightTravellers >= 9}
                          onClick={() => setFlightChildren(flightChildren + 1)}
                          className="w-8 h-8 rounded-lg border border-[#E5D9C3] bg-[#F2EDE4] text-xs font-bold flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Infants */}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-[#2D2D2D]">Infants</p>
                        <p className="text-[11px] text-[#8D867C]">Under 2 yrs (on lap)</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={flightInfants <= 0}
                          onClick={() => setFlightInfants(Math.max(0, flightInfants - 1))}
                          className="w-8 h-8 rounded-lg border border-[#E5D9C3] bg-[#F2EDE4] text-xs font-bold disabled:opacity-30 flex items-center justify-center"
                        >
                          -
                        </button>
                        <span className="w-5 text-center text-xs font-bold">{flightInfants}</span>
                        <button
                          type="button"
                          disabled={flightInfants >= flightAdults || totalFlightTravellers >= 9}
                          onClick={() => setFlightInfants(flightInfants + 1)}
                          className="w-8 h-8 rounded-lg border border-[#E5D9C3] bg-[#F2EDE4] text-xs font-bold flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Cabin Class */}
                  <div className="pt-2 border-t border-[#E5D9C3] space-y-1.5">
                    <label className="block text-xs font-bold text-[#3D4A3E]">Cabin Class</label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {(['Economy', 'Premium Economy', 'Business', 'First'] as FlightCabinClass[]).map(
                        (cls) => (
                          <button
                            key={cls}
                            type="button"
                            onClick={() => setFlightCabin(cls)}
                            className={`p-2 rounded-lg text-xs font-bold text-left transition border ${
                              flightCabin === cls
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
                    onClick={() => setShowFlightPassengerModal(false)}
                    className="w-full mt-3 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition"
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Form Content */}
          <form onSubmit={handleFlightSubmit} className="p-4 sm:p-6 space-y-5">
            {flightTripType !== 'multi-city' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
                {/* From */}
                <div className={flightTripType === 'return' ? 'sm:col-span-1 lg:col-span-3' : 'sm:col-span-1 lg:col-span-4'}>
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                    Flying From
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#D97706]">
                      <Plane className="w-4 h-4 rotate-45" />
                    </div>
                    <input
                      type="text"
                      id="flight-from-input"
                      value={flightFrom}
                      onChange={(e) => setFlightFrom(e.target.value)}
                      placeholder="e.g. Islamabad (ISB)"
                      className="w-full pl-10 pr-3 py-3 rounded-xl border border-[#E5D9C3] bg-white font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#3D4A3E] outline-none"
                      required
                    />
                  </div>
                </div>

                {/* Swap Button */}
                <div className="col-span-1 sm:col-span-2 lg:col-span-1 flex justify-center items-center -my-1 sm:-my-1 lg:my-0 lg:pb-1">
                  <button
                    type="button"
                    onClick={swapFlightCities}
                    title="Swap Destinations"
                    className="w-10 h-10 rounded-full border border-[#E5D9C3] bg-[#F2EDE4] hover:bg-[#3D4A3E] hover:text-white text-[#3D4A3E] flex items-center justify-center shadow-xs transition hover:scale-105"
                  >
                    <ArrowRightLeft className="w-4 h-4 rotate-90 lg:rotate-0" />
                  </button>
                </div>

                {/* To */}
                <div className={flightTripType === 'return' ? 'sm:col-span-1 lg:col-span-3' : 'sm:col-span-1 lg:col-span-4'}>
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                    Flying To
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#3D4A3E]">
                      <Plane className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      id="flight-to-input"
                      value={flightTo}
                      onChange={(e) => setFlightTo(e.target.value)}
                      placeholder="e.g. Skardu (KDU)"
                      className="w-full pl-10 pr-3 py-3 rounded-xl border border-[#E5D9C3] bg-white font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#3D4A3E] outline-none"
                      required
                    />
                  </div>
                </div>

                {/* Departure Date */}
                <div className={flightTripType === 'return' ? 'sm:col-span-1 lg:col-span-2' : 'sm:col-span-2 lg:col-span-3'}>
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                    Departure Date
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      id="flight-date-input"
                      value={flightDate}
                      min={todayStr}
                      onChange={(e) => setFlightDate(e.target.value)}
                      className="w-full px-3 py-3 rounded-xl border border-[#E5D9C3] bg-white font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#3D4A3E] outline-none"
                      required
                    />
                  </div>
                </div>

                {/* Return Date */}
                {flightTripType === 'return' && (
                  <div className="sm:col-span-1 lg:col-span-3">
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                      Return Date
                    </label>
                    <input
                      type="date"
                      id="flight-return-date-input"
                      value={flightReturnDate}
                      min={flightDate}
                      onChange={(e) => setFlightReturnDate(e.target.value)}
                      className="w-full px-3 py-3 rounded-xl border border-[#E5D9C3] bg-white font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#3D4A3E] outline-none"
                      required
                    />
                  </div>
                )}
              </div>
            ) : (
              /* Multi-city legs */
              <div className="space-y-3">
                {multiCityLegs.map((leg, index) => (
                  <div
                    key={leg.id}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 p-3 rounded-xl bg-[#F2EDE4]/60 border border-[#E5D9C3] items-center"
                  >
                    <div className="lg:col-span-1 flex items-center gap-1">
                      <span className="w-6 h-6 rounded-full bg-[#3D4A3E] text-white flex items-center justify-center text-xs font-bold">
                        {index + 1}
                      </span>
                    </div>
                    <div className="sm:col-span-1 lg:col-span-4">
                      <input
                        type="text"
                        value={leg.from}
                        onChange={(e) => handleLegChange(leg.id, 'from', e.target.value)}
                        placeholder="From (e.g. ISB)"
                        className="w-full px-3 py-2.5 rounded-lg border border-[#E5D9C3] bg-white text-xs font-bold"
                        required
                      />
                    </div>
                    <div className="sm:col-span-1 lg:col-span-4">
                      <input
                        type="text"
                        value={leg.to}
                        onChange={(e) => handleLegChange(leg.id, 'to', e.target.value)}
                        placeholder="To (e.g. KDU)"
                        className="w-full px-3 py-2.5 rounded-lg border border-[#E5D9C3] bg-white text-xs font-bold"
                        required
                      />
                    </div>
                    <div className="sm:col-span-1 lg:col-span-2">
                      <input
                        type="date"
                        value={leg.date}
                        min={todayStr}
                        onChange={(e) => handleLegChange(leg.id, 'date', e.target.value)}
                        className="w-full px-2 py-2.5 rounded-lg border border-[#E5D9C3] bg-white text-xs font-bold"
                        required
                      />
                    </div>
                    <div className="sm:col-span-1 lg:col-span-1 flex justify-end">
                      {multiCityLegs.length > 2 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveLeg(leg.id)}
                          className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg"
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
                    onClick={handleAddLeg}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-dashed border-[#3D4A3E] text-[#3D4A3E] font-bold text-xs hover:bg-[#F2EDE4]"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Another Flight Leg
                  </button>
                )}
              </div>
            )}

            {/* Quick Route Shortcuts */}
            <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-[#E5D9C3]/60 text-xs">
              <span className="font-extrabold text-[#8D867C] uppercase tracking-wider text-[10px]">
                Direct Flights:
              </span>
              {POPULAR_FLIGHT_ROUTES.map((route, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setFlightFrom(route.from);
                    setFlightTo(route.to);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#F2EDE4] hover:bg-[#E5D9C3] text-[#3D4A3E] font-bold text-[11px] transition flex items-center gap-1"
                >
                  <span>{route.label}</span>
                  <span className="text-[9px] bg-[#D97706]/15 text-[#B45309] px-1 rounded">
                    {route.tag}
                  </span>
                </button>
              ))}
            </div>

            {/* Direct filter & Action button */}
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 pt-1 border-t border-[#E5D9C3]/50">
              <label className="flex items-center gap-2 text-xs font-semibold text-[#3D4A3E] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={flightDirectOnly}
                  onChange={(e) => setFlightDirectOnly(e.target.checked)}
                  className="w-4 h-4 rounded text-[#D97706] accent-[#D97706]"
                />
                <span>Direct non-stop flights only (Islamabad ↔ Skardu / Gilgit)</span>
              </label>

              <div className="flex flex-col sm:flex-row items-center gap-3">
                <a
                  href={GOOGLE_FLIGHT_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3.5 bg-[#3D4A3E] hover:bg-[#2A342B] text-white font-bold rounded-xl shadow-md transition flex items-center justify-center gap-2 uppercase text-xs tracking-wider min-h-[44px]"
                  title="Fill out V Travels Flight Booking Request Form"
                >
                  <Sparkles className="w-4 h-4 text-[#D97706]" />
                  <span>Book Now (Request Form)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="submit"
                  id="search-flights-btn"
                  className="w-full sm:w-auto px-7 py-3.5 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl shadow-lg shadow-[#D97706]/20 transition flex items-center justify-center gap-2 uppercase text-xs tracking-wider min-h-[44px]"
                >
                  <Search className="w-4 h-4" />
                  <span>Search Live Schedules</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* ================= 2. BUSES ENGINE ================= */}
      {activeTab === 'buses' && (
        <form onSubmit={handleBusSubmit} className="p-4 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5D9C3] pb-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#3D4A3E]">
                Luxury Sleeper Coaches & Executive Buses (Rawalpindi, Lahore, Skardu & Gilgit)
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <label className="flex items-center gap-1.5 text-xs font-bold text-[#2D2D2D] cursor-pointer">
                <input
                  type="radio"
                  name="busTripType"
                  checked={busTripType === 'one-way'}
                  onChange={() => setBusTripType('one-way')}
                  className="accent-[#D97706]"
                />
                <span>One Way</span>
              </label>
              <label className="flex items-center gap-1.5 text-xs font-bold text-[#2D2D2D] cursor-pointer">
                <input
                  type="radio"
                  name="busTripType"
                  checked={busTripType === 'return'}
                  onChange={() => setBusTripType('return')}
                  className="accent-[#D97706]"
                />
                <span>Round Trip</span>
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
            {/* From */}
            <div className={busTripType === 'return' ? 'sm:col-span-1 lg:col-span-3' : 'sm:col-span-1 lg:col-span-4'}>
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                Departure Terminal
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#D97706]">
                  <Bus className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  id="bus-from-input"
                  value={busFrom}
                  onChange={(e) => setBusFrom(e.target.value)}
                  placeholder="e.g. Rawalpindi / Faizabad"
                  className="w-full pl-10 pr-3 py-3 rounded-xl border border-[#E5D9C3] bg-white font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#3D4A3E] outline-none"
                  required
                />
              </div>
            </div>

            {/* Swap */}
            <div className="col-span-1 sm:col-span-2 lg:col-span-1 flex justify-center items-center -my-1 sm:-my-1 lg:my-0 lg:pb-1">
              <button
                type="button"
                onClick={swapBusCities}
                title="Swap Bus Terminals"
                className="w-10 h-10 rounded-full border border-[#E5D9C3] bg-[#F2EDE4] hover:bg-[#3D4A3E] hover:text-white text-[#3D4A3E] flex items-center justify-center shadow-xs transition hover:scale-105"
              >
                <ArrowRightLeft className="w-4 h-4 rotate-90 lg:rotate-0" />
              </button>
            </div>

            {/* To */}
            <div className={busTripType === 'return' ? 'sm:col-span-1 lg:col-span-3' : 'sm:col-span-1 lg:col-span-4'}>
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                Arrival Terminal
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#3D4A3E]">
                  <MapPin className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  id="bus-to-input"
                  value={busTo}
                  onChange={(e) => setBusTo(e.target.value)}
                  placeholder="e.g. Skardu (Gamba / Yadgar)"
                  className="w-full pl-10 pr-3 py-3 rounded-xl border border-[#E5D9C3] bg-white font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#3D4A3E] outline-none"
                  required
                />
              </div>
            </div>

            {/* Departure Date */}
            <div className={busTripType === 'return' ? 'sm:col-span-1 lg:col-span-2' : 'sm:col-span-2 lg:col-span-3'}>
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                Travel Date
              </label>
              <input
                type="date"
                id="bus-date-input"
                value={busDate}
                min={todayStr}
                onChange={(e) => setBusDate(e.target.value)}
                className="w-full px-3 py-3 rounded-xl border border-[#E5D9C3] bg-white font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#3D4A3E] outline-none"
                required
              />
            </div>

            {/* Return Date */}
            {busTripType === 'return' && (
              <div className="sm:col-span-1 lg:col-span-3">
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                  Return Date
                </label>
                <input
                  type="date"
                  id="bus-return-date-input"
                  value={busReturnDate}
                  min={busDate}
                  onChange={(e) => setBusReturnDate(e.target.value)}
                  className="w-full px-3 py-3 rounded-xl border border-[#E5D9C3] bg-white font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#3D4A3E] outline-none"
                  required
                />
              </div>
            )}
          </div>

          {/* Quick Bus Hubs */}
          <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-[#E5D9C3]/60 text-xs">
            <span className="font-extrabold text-[#8D867C] uppercase tracking-wider text-[10px]">
              Frequent Routes:
            </span>
            {POPULAR_BUS_HUBS.map((hub, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setBusFrom(hub.from);
                  setBusTo(hub.to);
                }}
                className="px-2.5 py-1 rounded-lg bg-[#F2EDE4] hover:bg-[#E5D9C3] text-[#3D4A3E] font-bold text-[11px] transition flex items-center gap-1"
              >
                <span>{hub.label}</span>
                <span className="text-[9px] bg-[#3D4A3E]/10 text-[#3D4A3E] px-1 rounded font-semibold">
                  {hub.tag}
                </span>
              </button>
            ))}
          </div>

          {/* Class selection and submit button */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-1">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="w-1/2 sm:w-48">
                <label className="block text-[10px] font-extrabold uppercase text-[#8D867C] mb-0.5">
                  Coach Category
                </label>
                <select
                  value={busClass}
                  onChange={(e) => setBusClass(e.target.value)}
                  className="w-full px-3 py-2.5 bg-white border border-[#E5D9C3] rounded-xl text-xs font-bold text-[#2D2D2D]"
                >
                  <option value="Luxury Sleeper (Bed)">Luxury Sleeper (Bed)</option>
                  <option value="VIP 2x1 Recliner">VIP 2x1 Recliner</option>
                  <option value="Executive Coaster">Executive Coaster</option>
                  <option value="Standard AC Saloon">Standard AC Saloon</option>
                </select>
              </div>

              <div className="w-1/2 sm:w-32">
                <label className="block text-[10px] font-extrabold uppercase text-[#8D867C] mb-0.5">
                  Seats
                </label>
                <select
                  value={busSeats}
                  onChange={(e) => setBusSeats(Number(e.target.value))}
                  className="w-full px-3 py-2.5 bg-white border border-[#E5D9C3] rounded-xl text-xs font-bold text-[#2D2D2D]"
                >
                  {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                    <option key={n} value={n}>
                      {n} Seat{n > 1 ? 's' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              id="search-buses-btn"
              className="w-full sm:w-auto px-8 py-3.5 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl shadow-lg shadow-[#D97706]/20 transition flex items-center justify-center gap-2 uppercase text-xs tracking-wider min-h-[44px]"
            >
              <Search className="w-4 h-4" />
              <span>Search Bus Tickets</span>
            </button>
          </div>
        </form>
      )}

      {/* ================= 3. HOTELS & RESORTS ENGINE ================= */}
      {activeTab === 'hotels' && (
        <form onSubmit={handleHotelSubmit} className="p-4 sm:p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-[#E5D9C3] pb-2">
            <span className="text-xs font-bold text-[#3D4A3E]">
              Book Serena Heritage Forts, Shangrila Lake Resorts & Alpine Cottages in Gilgit-Baltistan
            </span>
            <span className="hidden sm:inline-block text-[10px] font-bold text-[#D97706] bg-[#D97706]/10 px-2 py-0.5 rounded">
              Native Agency Rates
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
            {/* Destination */}
            <div className="sm:col-span-2 lg:col-span-4">
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                Destination / Area in GB
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#D97706]">
                  <Building className="w-4 h-4" />
                </div>
                <select
                  value={hotelLocation}
                  onChange={(e) => setHotelLocation(e.target.value)}
                  className="w-full pl-10 pr-3 py-3 rounded-xl border border-[#E5D9C3] bg-white font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#3D4A3E] outline-none"
                >
                  {POPULAR_HOTEL_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Check-In */}
            <div className="sm:col-span-1 lg:col-span-3">
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                Check-in
              </label>
              <input
                type="date"
                id="hotel-checkin-input"
                value={hotelCheckIn}
                min={todayStr}
                onChange={(e) => setHotelCheckIn(e.target.value)}
                className="w-full px-3 py-3 rounded-xl border border-[#E5D9C3] bg-white font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#3D4A3E] outline-none"
                required
              />
            </div>

            {/* Check-Out */}
            <div className="sm:col-span-1 lg:col-span-3">
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                Check-out
              </label>
              <input
                type="date"
                id="hotel-checkout-input"
                value={hotelCheckOut}
                min={hotelCheckIn}
                onChange={(e) => setHotelCheckOut(e.target.value)}
                className="w-full px-3 py-3 rounded-xl border border-[#E5D9C3] bg-white font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#3D4A3E] outline-none"
                required
              />
            </div>

            {/* Guests Popover Toggle */}
            <div className="sm:col-span-2 lg:col-span-2 relative">
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                Rooms & Guests
              </label>
              <button
                type="button"
                onClick={() => setShowHotelGuestsModal(!showHotelGuestsModal)}
                className="w-full py-3 px-3.5 rounded-xl border border-[#E5D9C3] bg-white font-bold text-xs text-[#2D2D2D] flex items-center justify-between"
              >
                <span>
                  {hotelRooms}R, {totalHotelGuests}G
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#8D867C]" />
              </button>

              {showHotelGuestsModal && (
                <div className="absolute right-0 top-full mt-2 w-[calc(100vw-2rem)] max-w-xs bg-white rounded-2xl shadow-2xl border border-[#E5D9C3] p-4 z-50 text-[#2D2D2D] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold">Rooms</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={hotelRooms <= 1}
                        onClick={() => setHotelRooms(Math.max(1, hotelRooms - 1))}
                        className="w-8 h-8 rounded-lg border border-[#E5D9C3] bg-[#F2EDE4] text-xs font-bold disabled:opacity-30 flex items-center justify-center"
                      >
                        -
                      </button>
                      <span className="w-5 text-center text-xs font-bold">{hotelRooms}</span>
                      <button
                        type="button"
                        disabled={hotelRooms >= 6}
                        onClick={() => setHotelRooms(hotelRooms + 1)}
                        className="w-8 h-8 rounded-lg border border-[#E5D9C3] bg-[#F2EDE4] text-xs font-bold flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold">Adults</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={hotelAdults <= 1}
                        onClick={() => setHotelAdults(Math.max(1, hotelAdults - 1))}
                        className="w-8 h-8 rounded-lg border border-[#E5D9C3] bg-[#F2EDE4] text-xs font-bold disabled:opacity-30 flex items-center justify-center"
                      >
                        -
                      </button>
                      <span className="w-5 text-center text-xs font-bold">{hotelAdults}</span>
                      <button
                        type="button"
                        disabled={hotelAdults >= 12}
                        onClick={() => setHotelAdults(hotelAdults + 1)}
                        className="w-8 h-8 rounded-lg border border-[#E5D9C3] bg-[#F2EDE4] text-xs font-bold flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold">Children</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={hotelChildren <= 0}
                        onClick={() => setHotelChildren(Math.max(0, hotelChildren - 1))}
                        className="w-8 h-8 rounded-lg border border-[#E5D9C3] bg-[#F2EDE4] text-xs font-bold disabled:opacity-30 flex items-center justify-center"
                      >
                        -
                      </button>
                      <span className="w-5 text-center text-xs font-bold">{hotelChildren}</span>
                      <button
                        type="button"
                        disabled={hotelChildren >= 6}
                        onClick={() => setHotelChildren(hotelChildren + 1)}
                        className="w-8 h-8 rounded-lg border border-[#E5D9C3] bg-[#F2EDE4] text-xs font-bold flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowHotelGuestsModal(false)}
                    className="w-full py-2 bg-[#D97706] hover:bg-[#B45309] text-white rounded-xl text-xs font-bold"
                  >
                    Apply
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-1">
            <div className="w-full sm:w-auto flex items-center gap-2">
              <label className="text-xs font-bold text-[#8D867C] whitespace-nowrap">
                Category:
              </label>
              <select
                value={hotelCategory}
                onChange={(e) => setHotelCategory(e.target.value)}
                className="w-full sm:w-auto px-3 py-2.5 bg-white border border-[#E5D9C3] rounded-xl text-xs font-bold text-[#2D2D2D]"
              >
                <option value="5 Star Serena Heritage">5 Star Serena Heritage (Shigar/Khaplu)</option>
                <option value="4 Star Luxury Resort">4 Star Luxury Mountain Resort (Shangrila)</option>
                <option value="Deluxe Alpine Guest House">Deluxe Alpine Guest House</option>
                <option value="Luxury Glamping & Dome Tents">Luxury Glamping & Dome Tents</option>
              </select>
            </div>

            <button
              type="submit"
              id="search-hotels-btn"
              className="w-full sm:w-auto px-8 py-3.5 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl shadow-lg shadow-[#D97706]/20 transition flex items-center justify-center gap-2 uppercase text-xs tracking-wider min-h-[44px]"
            >
              <Search className="w-4 h-4" />
              <span>Search Hotels & Resorts</span>
            </button>
          </div>
        </form>
      )}

      {/* ================= 4. TRANSPORT & 4x4 ENGINE ================= */}
      {activeTab === 'transport' && (
        <form onSubmit={handleTransportSubmit} className="p-4 sm:p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-[#E5D9C3] pb-2">
            <span className="text-xs font-bold text-[#3D4A3E]">
              Private 4x4 Prado, Land Cruiser & Grand Cabin Rentals for Deosai, Khunjerab & KKH
            </span>
            <span className="hidden sm:inline-block text-[10px] font-bold text-[#3D4A3E] bg-[#3D4A3E]/10 px-2 py-0.5 rounded">
              Experienced Mountain Drivers
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
            {/* Vehicle Type */}
            <div className="sm:col-span-2 lg:col-span-4">
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                Vehicle Type
              </label>
              <select
                value={transportType}
                onChange={(e) => setTransportType(e.target.value)}
                className="w-full px-3 py-3 rounded-xl border border-[#E5D9C3] bg-white font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#3D4A3E] outline-none"
              >
                <option value="Toyota Prado 4x4 (TX / TZ)">Toyota Prado 4x4 (TX / TZ)</option>
                <option value="Land Cruiser V8 / Cygnus">Land Cruiser V8 / Cygnus</option>
                <option value="Toyota Hiace Grand Cabin (14-Seater)">Toyota Hiace Grand Cabin (14-Seater)</option>
                <option value="Toyota Coaster Saloon (22-Seater)">Toyota Coaster Saloon (22-Seater)</option>
                <option value="Toyota Revo / D-Max 4x4">Toyota Revo / D-Max 4x4</option>
                <option value="Suzuki Jimny 4x4">Suzuki Jimny 4x4 (Alpine Compact)</option>
              </select>
            </div>

            {/* Pickup */}
            <div className="sm:col-span-1 lg:col-span-3">
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                Pickup Location
              </label>
              <input
                type="text"
                value={transportPickup}
                onChange={(e) => setTransportPickup(e.target.value)}
                placeholder="e.g. Skardu Airport (KDU)"
                className="w-full px-3 py-3 rounded-xl border border-[#E5D9C3] bg-white font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#3D4A3E] outline-none"
                required
              />
            </div>

            {/* Dropoff / Destination */}
            <div className="sm:col-span-1 lg:col-span-3">
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                Travel Destination / Circuit
              </label>
              <input
                type="text"
                value={transportDropoff}
                onChange={(e) => setTransportDropoff(e.target.value)}
                placeholder="e.g. Deosai, Khaplu, Shigar"
                className="w-full px-3 py-3 rounded-xl border border-[#E5D9C3] bg-white font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#3D4A3E] outline-none"
                required
              />
            </div>

            {/* Days */}
            <div className="sm:col-span-2 lg:col-span-2">
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                Duration
              </label>
              <select
                value={transportDays}
                onChange={(e) => setTransportDays(Number(e.target.value))}
                className="w-full px-3 py-3 rounded-xl border border-[#E5D9C3] bg-white font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#3D4A3E] outline-none"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15].map((d) => (
                  <option key={d} value={d}>
                    {d} Day{d > 1 ? 's' : ''}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-1">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#3D4A3E] shrink-0" />
              <span className="text-xs text-[#8D867C] font-semibold">
                Includes AC 4x4, experienced local mountain driver, toolkits & high-altitude clearance
              </span>
            </div>

            <button
              type="submit"
              id="search-transport-btn"
              className="w-full sm:w-auto px-8 py-3.5 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl shadow-lg shadow-[#D97706]/20 transition flex items-center justify-center gap-2 uppercase text-xs tracking-wider min-h-[44px]"
            >
              <Car className="w-4 h-4" />
              <span>Book 4x4 Transport</span>
            </button>
          </div>
        </form>
      )}

      {/* ================= 5. HOLIDAY PACKAGES & TOURS ENGINE ================= */}
      {activeTab === 'tours' && (
        <form onSubmit={handleTourSubmit} className="p-4 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                Destination
              </label>
              <select
                value={tourDestination}
                onChange={(e) => setTourDestination(e.target.value)}
                className="w-full px-3 py-3 rounded-xl border border-[#E5D9C3] bg-white font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#3D4A3E] outline-none"
              >
                <option value="Skardu">Skardu & Deosai Plains</option>
                <option value="Hunza">Hunza Valley & Attabad</option>
                <option value="Gilgit">Gilgit & Naltar</option>
                <option value="Fairy Meadows">Fairy Meadows & Nanga Parbat</option>
                <option value="K2 Base Camp">K2 Base Camp & Concordia Trek</option>
                <option value="Autumn Blossom">Gilgit-Baltistan Autumn Special</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                Duration
              </label>
              <select
                value={tourDuration}
                onChange={(e) => setTourDuration(e.target.value)}
                className="w-full px-3 py-3 rounded-xl border border-[#E5D9C3] bg-white font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#3D4A3E] outline-none"
              >
                <option value="3-4">3 to 4 Days (Quick Getaway)</option>
                <option value="5-7">5 to 7 Days (Most Popular)</option>
                <option value="8-10">8 to 10 Days (Comprehensive)</option>
                <option value="12+">12 to 18 Days (Epic Expedition)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                Tour Style
              </label>
              <select
                value={tourStyle}
                onChange={(e) => setTourStyle(e.target.value)}
                className="w-full px-3 py-3 rounded-xl border border-[#E5D9C3] bg-white font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#3D4A3E] outline-none"
              >
                <option value="Family & Honeymoon Private">Family & Honeymoon Private</option>
                <option value="Luxury Resort Escapes">Luxury 5-Star Resort Escapes</option>
                <option value="Adventure Trekking & 4x4">Adventure Trekking & 4x4</option>
                <option value="Group Departure Tour">Fixed Group Departure</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                Travelers
              </label>
              <select
                value={tourTravelers}
                onChange={(e) => setTourTravelers(Number(e.target.value))}
                className="w-full px-3 py-3 rounded-xl border border-[#E5D9C3] bg-white font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#3D4A3E] outline-none"
              >
                {[1, 2, 3, 4, 5, 6, 8, 10, 15, 20].map((n) => (
                  <option key={n} value={n}>
                    {n} Person{n > 1 ? 's' : ''}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-1">
            <span className="text-xs text-[#8D867C] font-semibold">
              All tours include dedicated 4x4 Prado, vetted local hotels, licensed guides & airport transfers.
            </span>

            <button
              type="submit"
              id="search-tour-packages-btn"
              className="w-full sm:w-auto px-8 py-3.5 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl shadow-lg shadow-[#D97706]/20 transition flex items-center justify-center gap-2 uppercase text-xs tracking-wider min-h-[44px]"
            >
              <Compass className="w-4 h-4" />
              <span>Explore Tour Packages</span>
            </button>
          </div>
        </form>
      )}

      {/* ================= 6. E-VISAS ENGINE ================= */}
      {activeTab === 'visas' && (
        <div className="p-4 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5D9C3] pb-2">
            <div>
              <h4 className="font-bold text-sm text-[#3D4A3E]">
                Fast-Track International E-Visas & File Preparation
              </h4>
              <p className="text-xs text-[#8D867C]">
                Official submission desk for Dubai, Umrah, Turkey, Thailand, Malaysia & UK/Schengen files.
              </p>
            </div>
            <a
              href="/contact"
              className="text-xs font-bold text-[#D97706] hover:underline"
            >
              Consult Visa Officer &rarr;
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3">
            {[
              { name: 'Dubai (UAE)', flag: '🇦🇪', time: '24-48 hrs', price: 'Rs. 28,500' },
              { name: 'Saudi Umrah', flag: '🇸🇦', time: 'Instant E-Visa', price: 'Rs. 38,000' },
              { name: 'Turkey', flag: '🇹🇷', time: '10-15 days', price: 'Rs. 35,000' },
              { name: 'Thailand', flag: '🇹🇭', time: '5-7 days', price: 'Rs. 22,000' },
              { name: 'Malaysia', flag: '🇲🇾', time: '2-3 days', price: 'Rs. 19,500' },
              { name: 'Azerbaijan', flag: '🇦🇿', time: '3 hours', price: 'Rs. 14,500' },
              { name: 'United Kingdom', flag: '🇬🇧', time: 'File Prep', price: 'Rs. 65,000' },
              { name: 'Schengen Europe', flag: '🇪🇺', time: 'File Prep', price: 'Rs. 58,000' }
            ].map((v) => (
              <a
                key={v.name}
                href="/contact"
                className="p-3 rounded-xl border border-[#E5D9C3] bg-[#F2EDE4]/40 hover:bg-[#F2EDE4] hover:border-[#3D4A3E] transition group"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-2xl">{v.flag}</span>
                  <span className="text-[9px] font-bold text-[#3D4A3E] bg-white px-1.5 py-0.5 rounded border border-[#E5D9C3]">
                    {v.time}
                  </span>
                </div>
                <p className="font-bold text-xs text-[#2D2D2D] group-hover:text-[#3D4A3E]">
                  {v.name}
                </p>
                <p className="text-[11px] font-bold text-[#D97706] mt-0.5">{v.price}</p>
              </a>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-1">
            <span className="text-xs text-[#8D867C] font-semibold">
              Includes document verification, insurance, embassy appointments, and itinerary filing.
            </span>

            <a
              href="/contact"
              className="w-full sm:w-auto px-8 py-3.5 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl shadow-lg shadow-[#D97706]/20 transition flex items-center justify-center gap-2 uppercase text-xs tracking-wider min-h-[44px]"
            >
              <Sparkles className="w-4 h-4" />
              <span>Apply for Visa</span>
            </a>
          </div>
        </div>
      )}

      {/* Trust Guarantee Footer Bar */}
      <div className="bg-[#F2EDE4] px-4 sm:px-8 py-3 border-t border-[#E5D9C3] flex flex-wrap items-center justify-between text-xs text-[#8D867C] gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#3D4A3E]" />
          <span>Official ticketing partner for PIA, Airblue, Faisal Movers & Serena Hotels</span>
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
