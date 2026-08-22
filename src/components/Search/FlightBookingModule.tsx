import React, { useState, useEffect } from 'react';
import { Flight, FlightBooking, FlightPassenger } from '../../types';
import { apiService } from '../../services/api';
import { useToast } from '../UI/Toast';
import { useAuth } from '../../context/AuthContext';
import { formatPKR } from '../../utils/formatters';
import {
  Plane,
  Calendar,
  Users,
  Clock,
  Luggage,
  Coffee,
  CheckCircle2,
  AlertCircle,
  Tag,
  ShieldCheck,
  Search,
  Filter,
  ArrowRight,
  Printer,
  Download,
  Share2,
  Sparkles,
  ChevronDown,
  X,
  CreditCard,
  Building,
  PhoneCall,
  QrCode,
  ExternalLink
} from 'lucide-react';

export const GOOGLE_FLIGHT_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdUFPouNoiypBo8sTesugBspe_KnePnmUC6ph6JkoZ7r-WQYQ/viewform?pli=1';

interface FlightBookingModuleProps {
  initialSearchParams?: {
    tripType?: string;
    from?: string;
    to?: string;
    date?: string;
    returnDate?: string;
    adults?: number;
    children?: number;
    infants?: number;
    cabin?: string;
    directOnly?: boolean;
  };
}

export const FlightBookingModule: React.FC<FlightBookingModuleProps> = ({ initialSearchParams }) => {
  const { showToast } = useToast();
  const { user } = useAuth();

  // Search State
  const [fromCity, setFromCity] = useState(initialSearchParams?.from || 'Islamabad');
  const [toCity, setToCity] = useState(initialSearchParams?.to || 'Skardu');
  const [departureDate, setDepartureDate] = useState(
    initialSearchParams?.date || new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0]
  );
  const [returnDate, setReturnDate] = useState(
    initialSearchParams?.returnDate || new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0]
  );
  const [tripType, setTripType] = useState<'one-way' | 'return'>(
    initialSearchParams?.tripType === 'return' ? 'return' : 'one-way'
  );
  const [adults, setAdults] = useState(initialSearchParams?.adults || 1);
  const [childrenCount, setChildrenCount] = useState(initialSearchParams?.children || 0);
  const [infantsCount, setInfantsCount] = useState(initialSearchParams?.infants || 0);
  const [cabinClass, setCabinClass] = useState(initialSearchParams?.cabin || 'Economy');
  const [directOnly, setDirectOnly] = useState(initialSearchParams?.directOnly || false);

  // Filter State
  const [selectedAirline, setSelectedAirline] = useState<string>('All');
  const [selectedTimeWindow, setSelectedTimeWindow] = useState<string>('All');
  const [maxPriceFilter, setMaxPriceFilter] = useState<number>(35000);
  const [sortBy, setSortBy] = useState<'cheapest' | 'fastest' | 'earliest'>('cheapest');

  // Flight Data
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Booking Modal State
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState<boolean>(false);
  const [passengersList, setPassengersList] = useState<FlightPassenger[]>([]);
  const [contactName, setContactName] = useState(user?.name || '');
  const [contactPhone, setContactPhone] = useState(user?.phone || '');
  const [contactEmail, setContactEmail] = useState(user?.email || '');
  const [specialRequests, setSpecialRequests] = useState('');
  const [promoCodeInput, setPromoCodeInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discount: number } | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<
    'EasyPaisa' | 'JazzCash' | 'Credit / Debit Card' | 'Cash / Bank Transfer' | 'Pay at Desk (Gamba Skardu)'
  >('EasyPaisa');
  const [submittingBooking, setSubmittingBooking] = useState(false);

  // Issued E-Ticket State
  const [confirmedTicket, setConfirmedTicket] = useState<FlightBooking | null>(null);
  const [ticketModalOpen, setTicketModalOpen] = useState(false);

  // Quick City Presets
  const popularAirports = [
    { code: 'ISB', city: 'Islamabad', name: 'Islamabad Intl' },
    { code: 'KDU', city: 'Skardu', name: 'Skardu Airport' },
    { code: 'GIL', city: 'Gilgit', name: 'Gilgit Airport' },
    { code: 'LHE', city: 'Lahore', name: 'Allama Iqbal Intl' },
    { code: 'KHI', city: 'Karachi', name: 'Jinnah Intl' }
  ];

  // Initialize passenger list whenever passenger count changes
  useEffect(() => {
    const totalCount = adults + childrenCount;
    const initialList: FlightPassenger[] = [];
    for (let i = 0; i < totalCount; i++) {
      initialList.push({
        title: i === 0 ? 'Mr' : 'Ms',
        firstName: i === 0 && user?.name ? user.name.split(' ')[0] : '',
        lastName: i === 0 && user?.name ? user.name.split(' ')[1] || 'Traveler' : '',
        cnicOrPassport: '',
        seatNumber: `${Math.floor(i / 6) + 3}${['A', 'B', 'C', 'D', 'E', 'F'][i % 6]}`
      });
    }
    setPassengersList(initialList);
  }, [adults, childrenCount, user]);

  // Fetch Flights from API
  const fetchFlightsData = async () => {
    setLoading(true);
    try {
      const data = await apiService.getFlights({
        from: fromCity,
        to: toCity,
        date: departureDate,
        cabinClass: cabinClass !== 'All' ? cabinClass : undefined,
        directOnly: directOnly,
        airline: selectedAirline !== 'All' ? selectedAirline : undefined,
        sort: sortBy
      });
      setFlights(data);
    } catch (err: any) {
      console.error('Error fetching flights:', err);
      showToast('error', 'Search Error', 'Unable to fetch flight schedules. Showing available options.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFlightsData();
  }, [fromCity, toCity, departureDate, cabinClass, directOnly, selectedAirline, sortBy]);

  // Handle Search Submission
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchFlightsData();
  };

  // Swap From and To
  const handleSwapCities = () => {
    const temp = fromCity;
    setFromCity(toCity);
    setToCity(temp);
  };

  // Open Booking Modal for a flight
  const handleOpenBooking = (flight: Flight) => {
    setSelectedFlight(flight);
    setBookingModalOpen(true);
  };

  // Validate Promo Code
  const handleApplyPromo = async () => {
    if (!promoCodeInput.trim()) return;
    setPromoError(null);
    const code = promoCodeInput.trim().toUpperCase();
    if (code === 'WELCOME') {
      setAppliedPromo({ code, discount: 500 });
      showToast('success', 'Promo Applied!', 'Rs. 500 discount added to your booking.');
    } else if (code === 'SKARDU2026') {
      setAppliedPromo({ code, discount: 1500 });
      showToast('success', 'Special Promo Applied!', 'Rs. 1,500 Skardu Special discount added.');
    } else {
      setPromoError('Invalid promo code. Try WELCOME or SKARDU2026.');
    }
  };

  // Calculate pricing
  const totalTravelers = adults + childrenCount;
  const basePricePerPerson = selectedFlight?.price || 0;
  const rawTotal = basePricePerPerson * totalTravelers;
  const discountTotal = appliedPromo ? appliedPromo.discount : 0;
  const finalPrice = Math.max(0, rawTotal - discountTotal);

  // Submit Flight Booking
  const handleConfirmFlightBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFlight) return;
    if (!contactName || !contactPhone) {
      showToast('error', 'Contact Details Required', 'Please enter your Contact Name and Phone/WhatsApp.');
      return;
    }

    setSubmittingBooking(true);
    try {
      const bookingPayload = {
        flightId: selectedFlight.id,
        tripType,
        departureDate,
        returnDate: tripType === 'return' ? returnDate : undefined,
        passengers: passengersList,
        contactName,
        contactEmail: contactEmail || 'guest@vtravels.com',
        contactPhone,
        paymentMethod,
        specialRequests,
        promoCode: appliedPromo?.code,
        userId: user?.id
      };

      const res = await apiService.createFlightBooking(bookingPayload);
      setConfirmedTicket(res.booking);
      setBookingModalOpen(false);
      setTicketModalOpen(true);
      showToast('success', 'E-Ticket Issued!', `Booking Reference: ${res.booking.reference} | PNR: ${res.booking.pnr}`);
    } catch (err: any) {
      showToast('error', 'Booking Error', err.message || 'Unable to confirm flight booking.');
    } finally {
      setSubmittingBooking(false);
    }
  };

  // Client-side filtering
  const filteredFlights = flights.filter((f) => {
    if (f.price > maxPriceFilter) return false;
    if (selectedTimeWindow === 'Morning') {
      const hour = parseInt(f.departureTime.split(':')[0], 10);
      if (hour >= 12) return false;
    } else if (selectedTimeWindow === 'Afternoon') {
      const hour = parseInt(f.departureTime.split(':')[0], 10);
      if (hour < 12 || hour >= 18) return false;
    } else if (selectedTimeWindow === 'Evening') {
      const hour = parseInt(f.departureTime.split(':')[0], 10);
      if (hour < 18) return false;
    }
    return true;
  });

  return (
    <div className="space-y-8">
      {/* OFFICIAL GOOGLE FORM REQUEST BANNER */}
      <div className="bg-gradient-to-br from-[#2A342B] via-[#3D4A3E] to-[#1F2720] text-white rounded-3xl p-6 sm:p-8 border border-[#E5D9C3]/30 shadow-xl relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#D97706]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D97706]/20 text-[#F59E0B] text-xs font-extrabold uppercase tracking-wider border border-[#D97706]/40">
              <Sparkles className="w-3.5 h-3.5" /> Official Flight Booking Form
            </div>
            <h2 className="text-2xl sm:text-3xl font-black font-serif text-[#FDFCF9]">
              V Travels Flight Booking Request
            </h2>
            <p className="text-xs sm:text-sm text-[#E5D9C3] leading-relaxed">
              Fill out this form to request a flight booking. V Travel will check available flights and fares and contact you on WhatsApp. Submission does not confirm a booking.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-[#E5D9C3]/90 font-medium">
              <span className="bg-white/10 px-2.5 py-1 rounded-lg border border-white/10">
                ✈️ PIA, Airblue, AirSial, Fly Jinnah, SereneAir, South Air
              </span>
              <span className="bg-white/10 px-2.5 py-1 rounded-lg border border-white/10">
                🧳 7kg, 20kg, 30kg, 40kg Baggage
              </span>
              <span className="bg-white/10 px-2.5 py-1 rounded-lg border border-white/10">
                💬 Direct WhatsApp Response
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <a
              href={GOOGLE_FLIGHT_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 bg-[#D97706] hover:bg-[#B45309] text-white font-bold text-xs uppercase tracking-wider rounded-2xl shadow-xl shadow-[#D97706]/30 flex items-center justify-center gap-2.5 hover:scale-105 transition-all text-center min-h-[48px]"
            >
              <Sparkles className="w-4 h-4" />
              <span>Book Now (Google Form)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* SEARCH CONTROLS CONTAINER */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5D9C3] shadow-md space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E5D9C3]/70">
          {/* Trip Type Selector */}
          <div className="flex items-center space-x-2 bg-[#F2EDE4] p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setTripType('one-way')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                tripType === 'one-way'
                  ? 'bg-[#3D4A3E] text-white shadow-xs'
                  : 'text-[#3D4A3E] hover:text-[#2D2D2D]'
              }`}
            >
              One Way
            </button>
            <button
              type="button"
              onClick={() => setTripType('return')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                tripType === 'return'
                  ? 'bg-[#3D4A3E] text-white shadow-xs'
                  : 'text-[#3D4A3E] hover:text-[#2D2D2D]'
              }`}
            >
              Return Trip
            </button>
          </div>

          {/* Quick Route Shortcut Chips */}
          <div className="flex items-center flex-wrap gap-2 text-xs font-bold text-[#3D4A3E]">
            <span className="text-[#8D867C] font-semibold text-[11px]">Popular:</span>
            <button
              type="button"
              onClick={() => {
                setFromCity('Islamabad');
                setToCity('Skardu');
              }}
              className="px-2.5 py-1 rounded-lg bg-[#F2EDE4] hover:bg-[#E5D9C3] text-[11px] transition"
            >
              ISB ➔ Skardu
            </button>
            <button
              type="button"
              onClick={() => {
                setFromCity('Lahore');
                setToCity('Skardu');
              }}
              className="px-2.5 py-1 rounded-lg bg-[#F2EDE4] hover:bg-[#E5D9C3] text-[11px] transition"
            >
              LHE ➔ Skardu
            </button>
            <button
              type="button"
              onClick={() => {
                setFromCity('Karachi');
                setToCity('Skardu');
              }}
              className="px-2.5 py-1 rounded-lg bg-[#F2EDE4] hover:bg-[#E5D9C3] text-[11px] transition"
            >
              KHI ➔ Skardu
            </button>
            <button
              type="button"
              onClick={() => {
                setFromCity('Islamabad');
                setToCity('Gilgit');
              }}
              className="px-2.5 py-1 rounded-lg bg-[#F2EDE4] hover:bg-[#E5D9C3] text-[11px] transition"
            >
              ISB ➔ Gilgit
            </button>
          </div>
        </div>

        {/* Main Search Inputs Grid */}
        <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
          {/* Origin */}
          <div className="lg:col-span-3">
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
              Flying From
            </label>
            <div className="relative">
              <select
                value={fromCity}
                onChange={(e) => setFromCity(e.target.value)}
                className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl px-3.5 py-3 font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#D97706] outline-none"
              >
                <option value="Islamabad">Islamabad (ISB)</option>
                <option value="Skardu">Skardu (KDU)</option>
                <option value="Gilgit">Gilgit (GIL)</option>
                <option value="Lahore">Lahore (LHE)</option>
                <option value="Karachi">Karachi (KHI)</option>
                <option value="Peshawar">Peshawar (PEW)</option>
                <option value="Multan">Multan (MUX)</option>
              </select>
            </div>
          </div>

          {/* Swap Button */}
          <div className="hidden lg:flex lg:col-span-1 justify-center pb-2">
            <button
              type="button"
              onClick={handleSwapCities}
              title="Swap Departure and Arrival"
              className="w-10 h-10 rounded-full border border-[#E5D9C3] bg-[#F2EDE4] hover:bg-[#3D4A3E] hover:text-white text-[#3D4A3E] flex items-center justify-center transition-all hover:scale-105"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Destination */}
          <div className="lg:col-span-3">
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
              Flying To
            </label>
            <div className="relative">
              <select
                value={toCity}
                onChange={(e) => setToCity(e.target.value)}
                className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl px-3.5 py-3 font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#D97706] outline-none"
              >
                <option value="Skardu">Skardu Airport (KDU)</option>
                <option value="Gilgit">Gilgit Airport (GIL)</option>
                <option value="Islamabad">Islamabad Intl (ISB)</option>
                <option value="Lahore">Lahore Airport (LHE)</option>
                <option value="Karachi">Karachi Airport (KHI)</option>
              </select>
            </div>
          </div>

          {/* Departure Date */}
          <div className={tripType === 'return' ? 'lg:col-span-2' : 'lg:col-span-3'}>
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
              Departure Date
            </label>
            <input
              type="date"
              required
              value={departureDate}
              onChange={(e) => setDepartureDate(e.target.value)}
              className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl px-3.5 py-2.5 font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#D97706] outline-none"
            />
          </div>

          {/* Return Date */}
          {tripType === 'return' && (
            <div className="lg:col-span-2">
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
                Return Date
              </label>
              <input
                type="date"
                required
                min={departureDate}
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl px-3.5 py-2.5 font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#D97706] outline-none"
              />
            </div>
          )}

          {/* Search Button */}
          <div className="lg:col-span-2">
            <button
              type="submit"
              className="w-full py-3 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl shadow-lg shadow-[#D97706]/20 transition-all flex items-center justify-center gap-2 uppercase text-xs tracking-wider"
            >
              <Search className="w-4 h-4" />
              <span>Search Flights</span>
            </button>
          </div>
        </form>

        {/* Secondary Parameters: Passenger Count & Cabin */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#E5D9C3]/50 text-xs">
          <div>
            <label className="block font-bold text-[#8D867C] mb-1">Adults (12+ yrs)</label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setAdults(Math.max(1, adults - 1))}
                className="w-8 h-8 rounded-lg bg-[#F2EDE4] font-bold text-sm text-[#3D4A3E]"
              >
                -
              </button>
              <span className="font-extrabold text-sm">{adults}</span>
              <button
                type="button"
                onClick={() => setAdults(Math.min(9, adults + 1))}
                className="w-8 h-8 rounded-lg bg-[#F2EDE4] font-bold text-sm text-[#3D4A3E]"
              >
                +
              </button>
            </div>
          </div>

          <div>
            <label className="block font-bold text-[#8D867C] mb-1">Children (2 - 11 yrs)</label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setChildrenCount(Math.max(0, childrenCount - 1))}
                className="w-8 h-8 rounded-lg bg-[#F2EDE4] font-bold text-sm text-[#3D4A3E]"
              >
                -
              </button>
              <span className="font-extrabold text-sm">{childrenCount}</span>
              <button
                type="button"
                onClick={() => setChildrenCount(Math.min(9, childrenCount + 1))}
                className="w-8 h-8 rounded-lg bg-[#F2EDE4] font-bold text-sm text-[#3D4A3E]"
              >
                +
              </button>
            </div>
          </div>

          <div>
            <label className="block font-bold text-[#8D867C] mb-1">Cabin Class</label>
            <select
              value={cabinClass}
              onChange={(e) => setCabinClass(e.target.value)}
              className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl px-3 py-1.5 font-bold"
            >
              <option value="Economy">Economy Class</option>
              <option value="Executive">Executive Economy</option>
              <option value="Business">Business Class</option>
            </select>
          </div>
        </div>
      </div>

      {/* RESULTS AND SIDEBAR FILTERS LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Filter Sidebar */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-[#E5D9C3] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#E5D9C3]">
            <h3 className="font-bold font-serif text-[#3D4A3E] text-base flex items-center gap-2">
              <Filter className="w-4 h-4 text-[#D97706]" /> Filter Flight Results
            </h3>
            <span className="text-[11px] font-bold text-[#D97706] bg-[#F2EDE4] px-2.5 py-0.5 rounded-full">
              {filteredFlights.length} Flights
            </span>
          </div>

          {/* Sort By */}
          <div className="space-y-2">
            <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] block">
              Sort By
            </label>
            <div className="grid grid-cols-3 gap-1.5 bg-[#F2EDE4] p-1 rounded-xl text-center text-xs font-bold">
              <button
                type="button"
                onClick={() => setSortBy('cheapest')}
                className={`py-2 rounded-lg transition-all ${
                  sortBy === 'cheapest' ? 'bg-[#3D4A3E] text-white shadow-xs' : 'text-[#3D4A3E]'
                }`}
              >
                Lowest Fare
              </button>
              <button
                type="button"
                onClick={() => setSortBy('earliest')}
                className={`py-2 rounded-lg transition-all ${
                  sortBy === 'earliest' ? 'bg-[#3D4A3E] text-white shadow-xs' : 'text-[#3D4A3E]'
                }`}
              >
                Earliest
              </button>
              <button
                type="button"
                onClick={() => setSortBy('fastest')}
                className={`py-2 rounded-lg transition-all ${
                  sortBy === 'fastest' ? 'bg-[#3D4A3E] text-white shadow-xs' : 'text-[#3D4A3E]'
                }`}
              >
                Fastest
              </button>
            </div>
          </div>

          {/* Airline Filter */}
          <div className="space-y-2">
            <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] block">
              Airlines
            </label>
            <div className="space-y-1.5 text-xs font-semibold text-[#2D2D2D]">
              {['All', 'PIA', 'Airblue', 'Fly Jinnah', 'SereneAir'].map((airline) => (
                <label
                  key={airline}
                  className="flex items-center justify-between p-2 rounded-xl hover:bg-[#F2EDE4]/60 cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="airline-filter"
                      checked={selectedAirline === airline}
                      onChange={() => setSelectedAirline(airline)}
                      className="text-[#D97706] focus:ring-[#D97706]"
                    />
                    <span>{airline === 'All' ? 'All Partner Airlines' : airline}</span>
                  </div>
                  {airline === 'PIA' && (
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                      Direct KDU
                    </span>
                  )}
                </label>
              ))}
            </div>
          </div>

          {/* Departure Time Windows */}
          <div className="space-y-2">
            <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] block">
              Departure Time
            </label>
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              {[
                { id: 'All', label: 'Any Time' },
                { id: 'Morning', label: 'Morning (05:00 - 12:00)' },
                { id: 'Afternoon', label: 'Afternoon (12:00 - 18:00)' },
                { id: 'Evening', label: 'Evening (18:00+)' }
              ].map((time) => (
                <button
                  key={time.id}
                  type="button"
                  onClick={() => setSelectedTimeWindow(time.id)}
                  className={`p-2.5 rounded-xl border text-left text-[11px] font-bold transition-all ${
                    selectedTimeWindow === time.id
                      ? 'bg-[#3D4A3E] text-white border-[#3D4A3E]'
                      : 'bg-[#FDFCF9] border-[#E5D9C3] text-[#3D4A3E] hover:bg-[#F2EDE4]'
                  }`}
                >
                  {time.label}
                </button>
              ))}
            </div>
          </div>

          {/* Max Price Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-extrabold uppercase tracking-wider text-[#8D867C] text-[11px]">Max Fare</span>
              <span className="font-bold text-[#D97706] font-mono">{formatPKR(maxPriceFilter)}</span>
            </div>
            <input
              type="range"
              min="14000"
              max="45000"
              step="1000"
              value={maxPriceFilter}
              onChange={(e) => setMaxPriceFilter(Number(e.target.value))}
              className="w-full accent-[#D97706]"
            />
          </div>

          {/* V Travels Skardu Local Guarantee */}
          <div className="bg-[#F2EDE4]/80 p-4 rounded-2xl border border-[#E5D9C3] space-y-2 text-xs">
            <div className="flex items-center gap-2 font-bold text-[#3D4A3E]">
              <ShieldCheck className="w-4 h-4 text-[#D97706]" />
              <span>Native Skardu Ticketing Desk</span>
            </div>
            <p className="text-[#8D867C] text-[11px] leading-relaxed">
              Flight tickets issued directly from Gamba Bazar Skardu office. Instant PNR confirmation & flight weather status updates.
            </p>
          </div>
        </div>

        {/* Right Flight Results List */}
        <div className="lg:col-span-8 space-y-4">
          {loading ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-[#E5D9C3] space-y-3">
              <div className="w-10 h-10 border-4 border-[#D97706] border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-xs font-bold text-[#8D867C]">Fetching live PIA, Airblue & Fly Jinnah flight schedules...</p>
            </div>
          ) : filteredFlights.length > 0 ? (
            filteredFlights.map((flight) => (
              <div
                key={flight.id}
                className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E5D9C3] shadow-xs hover:shadow-md transition-all space-y-4 relative group"
              >
                {flight.featuredDeal && (
                  <span className="absolute -top-2.5 right-6 bg-[#D97706] text-white text-[10px] uppercase font-extrabold px-3 py-0.5 rounded-full shadow-xs">
                    Popular Route Deal
                  </span>
                )}

                {/* Top Flight Info Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E5D9C3]/60">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-[#F2EDE4] border border-[#E5D9C3] flex items-center justify-center font-bold font-serif text-[#3D4A3E] text-xs">
                      {flight.airlineCode}
                    </div>
                    <div>
                      <h4 className="text-sm font-extrabold text-[#2D2D2D]">{flight.airline}</h4>
                      <p className="text-xs text-[#8D867C] font-mono">
                        Flight #{flight.flightNumber} • {flight.aircraft}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#F2EDE4] text-[#3D4A3E] font-bold text-[11px]">
                      {flight.cabinClass}
                    </span>
                    {flight.refundable ? (
                      <span className="text-emerald-700 text-[11px] font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Refundable
                      </span>
                    ) : (
                      <span className="text-amber-700 text-[11px] font-bold">Non-Refundable</span>
                    )}
                  </div>
                </div>

                {/* Flight Schedule Timeline */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  {/* Departure */}
                  <div className="sm:col-span-3 text-left">
                    <span className="text-xl sm:text-2xl font-black font-serif text-[#3D4A3E]">
                      {flight.departureTime}
                    </span>
                    <span className="block text-xs font-bold text-[#2D2D2D]">{flight.departureAirportCode}</span>
                    <span className="block text-[11px] text-[#8D867C] truncate">{flight.departureCity}</span>
                  </div>

                  {/* Flight Route Path Visual */}
                  <div className="sm:col-span-4 text-center space-y-1">
                    <span className="text-[11px] font-bold text-[#8D867C]">{flight.duration}</span>
                    <div className="flex items-center justify-center gap-2 text-[#D97706]">
                      <div className="h-[2px] w-12 bg-[#E5D9C3]" />
                      <Plane className="w-4 h-4 rotate-45" />
                      <div className="h-[2px] w-12 bg-[#E5D9C3]" />
                    </div>
                    <span className="block text-[10px] font-extrabold text-emerald-700 uppercase tracking-wider">
                      {flight.stops === 0 ? 'Non-Stop Direct' : `${flight.stops} Stop`}
                    </span>
                  </div>

                  {/* Arrival */}
                  <div className="sm:col-span-2 text-left sm:text-right">
                    <span className="text-xl sm:text-2xl font-black font-serif text-[#3D4A3E]">
                      {flight.arrivalTime}
                    </span>
                    <span className="block text-xs font-bold text-[#2D2D2D]">{flight.arrivalAirportCode}</span>
                    <span className="block text-[11px] text-[#8D867C] truncate">{flight.arrivalCity}</span>
                  </div>

                  {/* Pricing & Booking Button */}
                  <div className="sm:col-span-3 text-right border-t sm:border-t-0 sm:border-l border-[#E5D9C3] pt-3 sm:pt-0 sm:pl-4 space-y-2">
                    <div>
                      <span className="text-[10px] text-[#8D867C] block uppercase font-bold">Per Passenger</span>
                      <span className="text-lg sm:text-xl font-black font-serif text-[#D97706]">
                        {formatPKR(flight.price)}
                      </span>
                    </div>

                    <a
                      href={GOOGLE_FLIGHT_FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5 hover:scale-[1.02]"
                    >
                      <Sparkles className="w-3.5 h-3.5" /> Book Now
                    </a>

                    <button
                      type="button"
                      onClick={() => handleOpenBooking(flight)}
                      className="w-full py-1.5 bg-[#F2EDE4] hover:bg-[#E5D9C3] text-[#3D4A3E] font-bold rounded-lg text-[11px] transition-all flex items-center justify-center gap-1"
                    >
                      <span>Select Seat & E-Pass</span>
                    </button>
                  </div>
                </div>

                {/* Bottom Amenities & Seat availability */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-[11px] text-[#8D867C] border-t border-[#E5D9C3]/40">
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center gap-1">
                      <Luggage className="w-3.5 h-3.5 text-[#3D4A3E]" /> {flight.baggage}
                    </span>
                    {flight.mealIncluded && (
                      <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                        <Coffee className="w-3.5 h-3.5" /> Complimentary Refreshment
                      </span>
                    )}
                  </div>
                  <span className="text-amber-800 font-bold bg-amber-50 px-2 py-0.5 rounded-md">
                    ⚡ Only {flight.seatsAvailable} seats left at this fare
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center border border-[#E5D9C3] space-y-4">
              <Plane className="w-12 h-12 text-[#8D867C] mx-auto opacity-40" />
              <h4 className="text-base font-bold font-serif text-[#3D4A3E]">No Direct Flights Found for Given Filter</h4>
              <p className="text-xs text-[#8D867C] max-w-md mx-auto">
                Try expanding your price range, clearing airline filters, or selecting Islamabad ⇄ Skardu airport route.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedAirline('All');
                  setSelectedTimeWindow('All');
                  setMaxPriceFilter(45000);
                  setFromCity('Islamabad');
                  setToCity('Skardu');
                }}
                className="px-5 py-2.5 bg-[#D97706] text-white font-bold text-xs uppercase tracking-wider rounded-xl"
              >
                Reset Filters & View All
              </button>
            </div>
          )}
        </div>
      </div>

      {/* BOOKING CHECKOUT MODAL */}
      {bookingModalOpen && selectedFlight && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-[#E5D9C3] shadow-2xl relative space-y-6 my-8 animate-in fade-in zoom-in-95">
            <button
              type="button"
              onClick={() => setBookingModalOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#F2EDE4] hover:bg-[#E5D9C3] flex items-center justify-center text-[#3D4A3E]"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Title */}
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#D97706]">
                Instant Domestic E-Ticketing
              </span>
              <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#3D4A3E]">
                Book Flight #{selectedFlight.flightNumber} ({selectedFlight.airline})
              </h3>
              <p className="text-xs text-[#8D867C]">
                {selectedFlight.departureCity} ({selectedFlight.departureAirportCode}) ➔ {selectedFlight.arrivalCity} (
                {selectedFlight.arrivalAirportCode}) on <strong>{departureDate}</strong>
              </p>
            </div>

            {/* Google Form Direct Link Banner */}
            <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-amber-900">
              <div>
                <strong className="block font-bold">V Travels Flight Booking Request Form</strong>
                <span className="text-[11px] text-amber-800">
                  Prefer submitting flight request via Google Form? We check fares & contact you on WhatsApp.
                </span>
              </div>
              <a
                href={GOOGLE_FLIGHT_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl text-xs uppercase tracking-wider shrink-0 transition shadow-xs flex items-center gap-1"
              >
                <span>Book Now (Form)</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <form onSubmit={handleConfirmFlightBooking} className="space-y-6 text-xs">
              {/* Passenger Info Subforms */}
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-[#E5D9C3]">
                  <h4 className="font-bold text-sm text-[#3D4A3E] flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-[#D97706]" /> Passenger Details ({passengersList.length})
                  </h4>
                  <span className="text-[11px] text-[#8D867C]">As shown on Government CNIC / Passport</span>
                </div>

                {passengersList.map((passenger, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-[#F2EDE4]/50 border border-[#E5D9C3] space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#3D4A3E]">Passenger {idx + 1}</span>
                      <span className="text-[10px] font-bold bg-[#3D4A3E] text-white px-2 py-0.5 rounded">
                        Seat: {passenger.seatNumber}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                      <div className="sm:col-span-2">
                        <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Title</label>
                        <select
                          value={passenger.title}
                          onChange={(e) => {
                            const updated = [...passengersList];
                            updated[idx].title = e.target.value as any;
                            setPassengersList(updated);
                          }}
                          className="w-full bg-white border border-[#E5D9C3] rounded-xl p-2 font-bold"
                        >
                          <option value="Mr">Mr</option>
                          <option value="Ms">Ms</option>
                          <option value="Mrs">Mrs</option>
                        </select>
                      </div>

                      <div className="sm:col-span-5">
                        <label className="block text-[10px] font-bold text-[#8D867C] mb-1">First & Middle Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Mohammad"
                          value={passenger.firstName}
                          onChange={(e) => {
                            const updated = [...passengersList];
                            updated[idx].firstName = e.target.value;
                            setPassengersList(updated);
                          }}
                          className="w-full bg-white border border-[#E5D9C3] rounded-xl p-2 font-bold"
                        />
                      </div>

                      <div className="sm:col-span-5">
                        <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Last Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Ali"
                          value={passenger.lastName}
                          onChange={(e) => {
                            const updated = [...passengersList];
                            updated[idx].lastName = e.target.value;
                            setPassengersList(updated);
                          }}
                          className="w-full bg-white border border-[#E5D9C3] rounded-xl p-2 font-bold"
                        />
                      </div>

                      <div className="sm:col-span-12">
                        <label className="block text-[10px] font-bold text-[#8D867C] mb-1">
                          CNIC (Pakistani) or Passport Number (Foreigners) *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. 37405-1234567-1 or BL987654"
                          value={passenger.cnicOrPassport}
                          onChange={(e) => {
                            const updated = [...passengersList];
                            updated[idx].cnicOrPassport = e.target.value;
                            setPassengersList(updated);
                          }}
                          className="w-full bg-white border border-[#E5D9C3] rounded-xl p-2 font-bold"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Primary Contact Details */}
              <div className="space-y-3">
                <h4 className="font-bold text-sm text-[#3D4A3E] pb-1 border-b border-[#E5D9C3]">
                  Contact & Ticket Delivery Details
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Contact Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Primary contact name"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">WhatsApp / Phone *</label>
                    <input
                      type="text"
                      required
                      placeholder="+92 348 4511415"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="name@gmail.com"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                    />
                  </div>
                </div>
              </div>

              {/* Promo Code & Payment Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E5D9C3]">
                {/* Promo Code Box */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-[#8D867C]">Promo / Discount Voucher</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Enter promo (e.g. WELCOME)"
                      value={promoCodeInput}
                      onChange={(e) => setPromoCodeInput(e.target.value)}
                      className="flex-1 uppercase font-mono font-bold bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl px-3 py-2"
                    />
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className="px-4 py-2 bg-[#3D4A3E] text-white font-bold rounded-xl"
                    >
                      Apply
                    </button>
                  </div>
                  {appliedPromo && (
                    <span className="text-[11px] text-emerald-700 font-bold block">
                      ✓ Promo "{appliedPromo.code}" applied (-{formatPKR(appliedPromo.discount)})
                    </span>
                  )}
                  {promoError && <span className="text-[11px] text-rose-700 font-bold block">{promoError}</span>}
                </div>

                {/* Payment Selection */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-[#8D867C]">Select Payment Method</label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value as any)}
                    className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                  >
                    <option value="EasyPaisa">EasyPaisa Mobile Account</option>
                    <option value="JazzCash">JazzCash Mobile Account</option>
                    <option value="Credit / Debit Card">Credit / Debit Card (Visa / Mastercard)</option>
                    <option value="Cash / Bank Transfer">1Link Direct Bank Transfer (HBL / Meezan)</option>
                    <option value="Pay at Desk (Gamba Skardu)">Pay at V Travels Desk in Gamba Skardu</option>
                  </select>
                </div>
              </div>

              {/* Total Summary Breakdown */}
              <div className="p-4 rounded-2xl bg-[#3D4A3E] text-white flex items-center justify-between">
                <div>
                  <span className="text-xs text-[#E5D9C3] block">
                    Total for {totalTravelers} passenger(s)
                  </span>
                  <span className="text-xl font-black font-serif text-[#D97706]">{formatPKR(finalPrice)}</span>
                </div>
                <button
                  type="submit"
                  disabled={submittingBooking}
                  className="px-8 py-3 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl uppercase tracking-wider text-xs shadow-lg transition-all"
                >
                  {submittingBooking ? 'Issuing E-Ticket...' : 'Confirm & Issue E-Ticket'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CONFIRMED E-TICKET BOARDING PASS MODAL */}
      {ticketModalOpen && confirmedTicket && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-[#E5D9C3] shadow-2xl relative space-y-6 my-8">
            <button
              type="button"
              onClick={() => setTicketModalOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#F2EDE4] hover:bg-[#E5D9C3] flex items-center justify-center text-[#3D4A3E]"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Official Header */}
            <div className="text-center space-y-1 pb-4 border-b border-[#E5D9C3]">
              <div className="inline-flex items-center gap-1.5 text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full text-xs font-bold mb-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Electronic Ticket Issued & Confirmed
              </div>
              <h3 className="text-2xl font-black font-serif text-[#3D4A3E]">V Travels Flight Boarding Voucher</h3>
              <p className="text-xs text-[#8D867C]">
                Agency Desk: Gamba Bazar Skardu, Gilgit-Baltistan • 24/7 Helpline: +92 348 4511415
              </p>
            </div>

            {/* Boarding Pass Ticket Container */}
            <div className="bg-[#FDFCF9] rounded-2xl border-2 border-dashed border-[#E5D9C3] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E5D9C3]">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8D867C] block">Airline PNR</span>
                  <span className="text-xl font-mono font-black text-[#D97706]">{confirmedTicket.pnr}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8D867C] block">Booking Ref</span>
                  <span className="text-sm font-mono font-bold text-[#3D4A3E]">{confirmedTicket.reference}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8D867C] block">Flight No</span>
                  <span className="text-sm font-extrabold text-[#2D2D2D]">{confirmedTicket.flight.flightNumber}</span>
                </div>
              </div>

              {/* Route & Times */}
              <div className="grid grid-cols-3 gap-2 items-center text-center py-2">
                <div>
                  <span className="text-xs text-[#8D867C] block">{confirmedTicket.flight.departureCity}</span>
                  <span className="text-2xl font-black font-serif text-[#3D4A3E]">
                    {confirmedTicket.flight.departureAirportCode}
                  </span>
                  <span className="text-xs font-bold text-[#2D2D2D] block">{confirmedTicket.flight.departureTime}</span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-[#8D867C] block">{confirmedTicket.departureDate}</span>
                  <div className="flex items-center justify-center gap-1 text-[#D97706]">
                    <div className="h-[1px] w-6 bg-[#E5D9C3]" />
                    <Plane className="w-4 h-4 rotate-45" />
                    <div className="h-[1px] w-6 bg-[#E5D9C3]" />
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 block">Confirmed Seat</span>
                </div>

                <div>
                  <span className="text-xs text-[#8D867C] block">{confirmedTicket.flight.arrivalCity}</span>
                  <span className="text-2xl font-black font-serif text-[#3D4A3E]">
                    {confirmedTicket.flight.arrivalAirportCode}
                  </span>
                  <span className="text-xs font-bold text-[#2D2D2D] block">{confirmedTicket.flight.arrivalTime}</span>
                </div>
              </div>

              {/* Passenger List */}
              <div className="pt-2 border-t border-[#E5D9C3] space-y-2 text-xs">
                <span className="font-bold text-[#8D867C] text-[10px] uppercase tracking-wider block">
                  Passenger(s) Manifest
                </span>
                {confirmedTicket.passengers.map((p, i) => (
                  <div key={i} className="flex justify-between items-center bg-white p-2 rounded-xl border border-[#E5D9C3]">
                    <div>
                      <span className="font-bold text-[#2D2D2D]">
                        {p.title} {p.firstName} {p.lastName}
                      </span>
                      <span className="text-[11px] text-[#8D867C] block">CNIC/Passport: {p.cnicOrPassport}</span>
                    </div>
                    <span className="font-mono font-bold bg-[#F2EDE4] px-2.5 py-1 rounded text-[#3D4A3E]">
                      Seat: {p.seatNumber || 'Assigned at Check-in'}
                    </span>
                  </div>
                ))}
              </div>

              {/* Baggage and Payment Status */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-[11px] text-[#8D867C] border-t border-[#E5D9C3]">
                <span>Baggage: {confirmedTicket.flight.baggage}</span>
                <span className="font-bold text-emerald-800">Payment: Paid ({confirmedTicket.paymentMethod})</span>
                <span className="font-bold text-[#3D4A3E]">Total Paid: {formatPKR(confirmedTicket.totalAmount)}</span>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="w-full sm:w-auto px-6 py-3 bg-[#F2EDE4] hover:bg-[#E5D9C3] text-[#3D4A3E] font-bold rounded-xl text-xs flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4" /> Print / Save E-Ticket
              </button>

              <a
                href={`https://wa.me/923484511415?text=${encodeURIComponent(
                  `Hello V Travels, my flight booking PNR is ${confirmedTicket.pnr} for ${confirmedTicket.flight.departureCity} to ${confirmedTicket.flight.arrivalCity} on ${confirmedTicket.departureDate}. Please assist with boarding pass.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4" /> WhatsApp Skardu Desk
              </a>

              <a
                href="/dashboard"
                className="w-full sm:w-auto px-6 py-3 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2"
              >
                View in My Bookings
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
