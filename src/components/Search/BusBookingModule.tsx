import React, { useState, useEffect } from 'react';
import { Bus, BusBooking } from '../../types';
import { apiService } from '../../services/api';
import { useToast } from '../UI/Toast';
import { useAuth } from '../../context/AuthContext';
import { formatPKR } from '../../utils/formatters';
import {
  Car,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  Users,
  Wifi,
  Coffee,
  Zap,
  Printer,
  PhoneCall,
  Search,
  Filter,
  X,
  ShieldCheck,
  Tag,
  AlertCircle
} from 'lucide-react';

interface BusBookingModuleProps {
  initialSearchParams?: {
    from?: string;
    to?: string;
    date?: string;
    operator?: string;
    busType?: string;
  };
}

export const BusBookingModule: React.FC<BusBookingModuleProps> = ({ initialSearchParams }) => {
  const { showToast } = useToast();
  const { user } = useAuth();

  // Search State
  const [fromCity, setFromCity] = useState(initialSearchParams?.from || 'Rawalpindi / Islamabad');
  const [toCity, setToCity] = useState(initialSearchParams?.to || 'Skardu');
  const [travelDate, setTravelDate] = useState(
    initialSearchParams?.date || new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0]
  );
  const [selectedOperator, setSelectedOperator] = useState<string>(initialSearchParams?.operator || 'All');
  const [selectedBusType, setSelectedBusType] = useState<string>(initialSearchParams?.busType || 'All');
  const [sortBy, setSortBy] = useState<'cheapest' | 'earliest' | 'rating'>('cheapest');

  // Data State
  const [buses, setBuses] = useState<Bus[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Seat Selection & Checkout State
  const [activeBusForSeatSelection, setActiveBusForSeatSelection] = useState<Bus | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [passengerName, setPassengerName] = useState(user?.name || '');
  const [passengerCnic, setPassengerCnic] = useState('');
  const [passengerPhone, setPassengerPhone] = useState(user?.phone || '');
  const [passengerEmail, setPassengerEmail] = useState(user?.email || '');
  const [passengerGender, setPassengerGender] = useState<'Male' | 'Female'>('Male');
  const [promoCodeInput, setPromoCodeInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discount: number } | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<
    'EasyPaisa' | 'JazzCash' | 'Bank Transfer' | 'Cash at Gamba Office'
  >('EasyPaisa');
  const [submittingBooking, setSubmittingBooking] = useState(false);

  // Confirmed Bus Ticket State
  const [confirmedBusTicket, setConfirmedBusTicket] = useState<BusBooking | null>(null);
  const [ticketModalOpen, setTicketModalOpen] = useState(false);

  const fetchBusesData = async () => {
    setLoading(true);
    try {
      const data = await apiService.getBuses({
        from: fromCity,
        to: toCity,
        date: travelDate,
        operator: selectedOperator !== 'All' ? selectedOperator : undefined,
        busType: selectedBusType !== 'All' ? selectedBusType : undefined,
        sort: sortBy
      });
      setBuses(data);
    } catch (err: any) {
      console.error('Error loading buses:', err);
      showToast('error', 'Search Error', 'Unable to fetch bus schedules.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBusesData();
  }, [fromCity, toCity, travelDate, selectedOperator, selectedBusType, sortBy]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchBusesData();
  };

  const handleOpenSeatSelection = (bus: Bus) => {
    setActiveBusForSeatSelection(bus);
    setSelectedSeats([]);
    setAppliedPromo(null);
    setPromoCodeInput('');
  };

  const toggleSeatSelection = (seatNo: string) => {
    if (!activeBusForSeatSelection) return;
    if (activeBusForSeatSelection.bookedSeats.includes(seatNo)) {
      showToast('info', 'Seat Unavailable', `Seat ${seatNo} is already booked by another traveler.`);
      return;
    }

    if (selectedSeats.includes(seatNo)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seatNo));
    } else {
      if (selectedSeats.length >= 6) {
        showToast('error', 'Max Seats', 'You can select up to 6 seats per booking.');
        return;
      }
      setSelectedSeats([...selectedSeats, seatNo]);
    }
  };

  // Promo Code Validation
  const handleApplyPromo = () => {
    if (!promoCodeInput.trim()) return;
    setPromoError(null);
    const code = promoCodeInput.trim().toUpperCase();
    if (code === 'WELCOME') {
      setAppliedPromo({ code, discount: 300 });
      showToast('success', 'Promo Applied!', 'Rs. 300 discount added.');
    } else if (code === 'SKARDU2026') {
      setAppliedPromo({ code, discount: 800 });
      showToast('success', 'Special Promo Applied!', 'Rs. 800 discount added.');
    } else {
      setPromoError('Invalid promo code. Try WELCOME or SKARDU2026.');
    }
  };

  // Pricing calculations
  const seatCount = selectedSeats.length;
  const rawFare = (activeBusForSeatSelection?.price || 0) * seatCount;
  const discountAmount = appliedPromo ? appliedPromo.discount : 0;
  const finalBusTotal = Math.max(0, rawFare - discountAmount);

  // Submit Bus Booking
  const handleConfirmBusBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeBusForSeatSelection || selectedSeats.length === 0) {
      showToast('error', 'Select Seats', 'Please pick at least 1 seat to proceed.');
      return;
    }
    if (!passengerName || !passengerPhone || !passengerCnic) {
      showToast('error', 'Details Required', 'Please provide Passenger Name, CNIC, and WhatsApp Phone number.');
      return;
    }

    setSubmittingBooking(true);
    try {
      const payload = {
        busId: activeBusForSeatSelection.id,
        travelDate,
        selectedSeats,
        passengerName,
        passengerCnic,
        passengerPhone,
        passengerEmail: passengerEmail || 'guest@vtravels.com',
        passengerGender,
        boardingTerminal: activeBusForSeatSelection.departureTerminal,
        droppingTerminal: activeBusForSeatSelection.arrivalTerminal,
        paymentMethod,
        promoCode: appliedPromo?.code,
        userId: user?.id
      };

      const res = await apiService.createBusBooking(payload);
      setConfirmedBusTicket(res.booking);
      setActiveBusForSeatSelection(null);
      setTicketModalOpen(true);
      showToast('success', 'Bus Ticket Issued!', `Ticket: ${res.booking.ticketNumber}`);
    } catch (err: any) {
      showToast('error', 'Booking Error', err.message || 'Unable to book bus ticket.');
    } finally {
      setSubmittingBooking(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* SEARCH CONTROLS */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5D9C3] shadow-md space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E5D9C3]/70">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#D97706]">
              Executive AC & Sleeper Bus Services
            </span>
            <h3 className="text-xl font-bold font-serif text-[#3D4A3E]">
              Intercity Bus Tickets to Skardu & Northern Pakistan
            </h3>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#3D4A3E]">
            <span className="text-[#8D867C]">Popular:</span>
            <button
              type="button"
              onClick={() => {
                setFromCity('Rawalpindi / Islamabad');
                setToCity('Skardu');
              }}
              className="px-2.5 py-1 bg-[#F2EDE4] hover:bg-[#E5D9C3] rounded-lg text-[11px]"
            >
              Faizabad ➔ Skardu
            </button>
            <button
              type="button"
              onClick={() => {
                setFromCity('Lahore');
                setToCity('Skardu');
              }}
              className="px-2.5 py-1 bg-[#F2EDE4] hover:bg-[#E5D9C3] rounded-lg text-[11px]"
            >
              Lahore ➔ Skardu
            </button>
          </div>
        </div>

        <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-3">
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
              Departure City / Terminal
            </label>
            <select
              value={fromCity}
              onChange={(e) => setFromCity(e.target.value)}
              className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl px-3.5 py-3 font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#D97706] outline-none"
            >
              <option value="Rawalpindi / Islamabad">Rawalpindi / Islamabad (Faizabad)</option>
              <option value="Lahore">Lahore (Thokar Niaz Baig / Kalma Chowk)</option>
              <option value="Skardu">Skardu (Yadgar Chowk / Gamba)</option>
              <option value="Gilgit">Gilgit (Jutial Terminal)</option>
            </select>
          </div>

          <div className="lg:col-span-3">
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
              Destination City
            </label>
            <select
              value={toCity}
              onChange={(e) => setToCity(e.target.value)}
              className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl px-3.5 py-3 font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#D97706] outline-none"
            >
              <option value="Skardu">Skardu (Main Bazar / Yadgar Chowk)</option>
              <option value="Rawalpindi / Islamabad">Rawalpindi / Islamabad</option>
              <option value="Gilgit">Gilgit Terminal</option>
              <option value="Lahore">Lahore Terminal</option>
            </select>
          </div>

          <div className="lg:col-span-3">
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] mb-1">
              Travel Date
            </label>
            <input
              type="date"
              required
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl px-3.5 py-2.5 font-bold text-xs sm:text-sm text-[#2D2D2D] focus:ring-2 focus:ring-[#D97706] outline-none"
            />
          </div>

          <div className="lg:col-span-3">
            <button
              type="submit"
              className="w-full py-3 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl shadow-lg shadow-[#D97706]/20 transition-all flex items-center justify-center gap-2 uppercase text-xs tracking-wider"
            >
              <Search className="w-4 h-4" />
              <span>Search Bus Schedules</span>
            </button>
          </div>
        </form>
      </div>

      {/* OPERATORS & LISTINGS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Filters */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-[#E5D9C3] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#E5D9C3]">
            <h4 className="font-bold font-serif text-[#3D4A3E] text-base flex items-center gap-2">
              <Filter className="w-4 h-4 text-[#D97706]" /> Bus Operators
            </h4>
            <span className="text-[11px] font-bold text-[#D97706] bg-[#F2EDE4] px-2.5 py-0.5 rounded-full">
              {buses.length} Buses
            </span>
          </div>

          {/* Operator Radio */}
          <div className="space-y-2">
            <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] block">
              Bus Company
            </label>
            <div className="space-y-1.5 text-xs font-semibold text-[#2D2D2D]">
              {['All', 'Faisal Movers', 'Daewoo Express', 'Mashabrum Tours', 'Kainat Travels', 'Northern Coach'].map(
                (op) => (
                  <label
                    key={op}
                    className="flex items-center justify-between p-2 rounded-xl hover:bg-[#F2EDE4]/60 cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="bus-operator"
                        checked={selectedOperator === op}
                        onChange={() => setSelectedOperator(op)}
                        className="text-[#D97706] focus:ring-[#D97706]"
                      />
                      <span>{op === 'All' ? 'All Verified Operators' : op}</span>
                    </div>
                  </label>
                )
              )}
            </div>
          </div>

          {/* Bus Class */}
          <div className="space-y-2">
            <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] block">
              Bus Class / Seating
            </label>
            <div className="space-y-1.5 text-xs font-semibold">
              {['All', 'Super Luxury Sleeper', 'Executive AC', 'Business Class'].map((btype) => (
                <button
                  key={btype}
                  type="button"
                  onClick={() => setSelectedBusType(btype)}
                  className={`w-full p-2.5 rounded-xl border text-left text-[11px] font-bold transition-all ${
                    selectedBusType === btype
                      ? 'bg-[#3D4A3E] text-white border-[#3D4A3E]'
                      : 'bg-[#FDFCF9] border-[#E5D9C3] text-[#3D4A3E] hover:bg-[#F2EDE4]'
                  }`}
                >
                  {btype === 'All' ? 'All Class Types' : btype}
                </button>
              ))}
            </div>
          </div>

          {/* Route Info Badge */}
          <div className="bg-[#F2EDE4]/80 p-4 rounded-2xl border border-[#E5D9C3] space-y-2 text-xs">
            <div className="flex items-center gap-2 font-bold text-[#3D4A3E]">
              <MapPin className="w-4 h-4 text-[#D97706]" />
              <span>Route: Jaglot-Skardu Expressway</span>
            </div>
            <p className="text-[#8D867C] text-[11px] leading-relaxed">
              Standard transit time is 15-18 hours through scenic Babusar/KKH and Jaglot canyon highway. Refreshment stops at Besham and Chilas.
            </p>
          </div>
        </div>

        {/* Right Bus Schedule Cards */}
        <div className="lg:col-span-8 space-y-4">
          {loading ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-[#E5D9C3] space-y-3">
              <div className="w-10 h-10 border-4 border-[#D97706] border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-xs font-bold text-[#8D867C]">Loading live Faisal Movers & Daewoo schedules...</p>
            </div>
          ) : buses.length > 0 ? (
            buses.map((bus) => (
              <div
                key={bus.id}
                className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E5D9C3] shadow-xs hover:shadow-md transition-all space-y-4"
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E5D9C3]/60">
                  <div>
                    <h4 className="text-base font-bold text-[#2D2D2D] font-serif">{bus.operator}</h4>
                    <p className="text-xs text-[#8D867C] font-semibold">{bus.busType} • {bus.viaRoute}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full">
                      ★ {bus.rating} ({bus.reviewsCount} reviews)
                    </span>
                  </div>
                </div>

                {/* Times & Price */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <div className="sm:col-span-3 text-left">
                    <span className="text-xl sm:text-2xl font-black font-serif text-[#3D4A3E]">
                      {bus.departureTime}
                    </span>
                    <span className="block text-xs font-bold text-[#2D2D2D]">{bus.departureCity}</span>
                    <span className="block text-[11px] text-[#8D867C] truncate">{bus.departureTerminal}</span>
                  </div>

                  <div className="sm:col-span-4 text-center space-y-1">
                    <span className="text-[11px] font-bold text-[#8D867C]">{bus.duration}</span>
                    <div className="flex items-center justify-center gap-2 text-[#D97706]">
                      <div className="h-[2px] w-12 bg-[#E5D9C3]" />
                      <Car className="w-4 h-4" />
                      <div className="h-[2px] w-12 bg-[#E5D9C3]" />
                    </div>
                    <span className="block text-[10px] text-emerald-700 font-extrabold uppercase">
                      {bus.availableSeatsCount} Seats Available
                    </span>
                  </div>

                  <div className="sm:col-span-2 text-left sm:text-right">
                    <span className="text-xl sm:text-2xl font-black font-serif text-[#3D4A3E]">
                      {bus.arrivalTime}
                    </span>
                    <span className="block text-xs font-bold text-[#2D2D2D]">{bus.arrivalCity}</span>
                    <span className="block text-[11px] text-[#8D867C] truncate">{bus.arrivalTerminal}</span>
                  </div>

                  <div className="sm:col-span-3 text-right border-t sm:border-t-0 sm:border-l border-[#E5D9C3] pt-3 sm:pt-0 sm:pl-4 space-y-2">
                    <div>
                      <span className="text-[10px] text-[#8D867C] block uppercase font-bold">Ticket Fare</span>
                      <span className="text-xl font-black font-serif text-[#D97706]">{formatPKR(bus.price)}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenSeatSelection(bus)}
                      className="w-full py-2.5 bg-[#3D4A3E] hover:bg-[#D97706] text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all shadow-md"
                    >
                      Select Seats & Book
                    </button>
                  </div>
                </div>

                {/* Amenities */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-[11px] text-[#8D867C] border-t border-[#E5D9C3]/40">
                  <div className="flex flex-wrap items-center gap-3">
                    {bus.amenities.map((a, i) => (
                      <span key={i} className="flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-[#D97706]" /> {a}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center border border-[#E5D9C3] space-y-3">
              <p className="text-xs font-bold text-[#8D867C]">No bus departures found matching your filter.</p>
            </div>
          )}
        </div>
      </div>

      {/* INTERACTIVE SEAT SELECTION & CHECKOUT MODAL */}
      {activeBusForSeatSelection && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 border border-[#E5D9C3] shadow-2xl relative space-y-6 my-8 animate-in fade-in zoom-in-95">
            <button
              type="button"
              onClick={() => setActiveBusForSeatSelection(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#F2EDE4] hover:bg-[#E5D9C3] flex items-center justify-center text-[#3D4A3E]"
            >
              <X className="w-4 h-4" />
            </button>

            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#D97706]">
                Interactive Seat Selector
              </span>
              <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#3D4A3E]">
                {activeBusForSeatSelection.operator} ({activeBusForSeatSelection.busType})
              </h3>
              <p className="text-xs text-[#8D867C]">
                {activeBusForSeatSelection.departureCity} ➔ {activeBusForSeatSelection.arrivalCity} • Departure: {travelDate} at {activeBusForSeatSelection.departureTime}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Visual Bus Seat Grid Layout */}
              <div className="md:col-span-6 bg-[#FDFCF9] p-5 rounded-2xl border border-[#E5D9C3] space-y-4 text-center">
                <div className="flex justify-between items-center pb-2 border-b border-[#E5D9C3] text-xs font-bold text-[#8D867C]">
                  <span>Front (Driver)</span>
                  <span className="w-6 h-6 rounded-full bg-[#3D4A3E] text-white flex items-center justify-center text-[10px]">
                    🛞
                  </span>
                </div>

                {/* Seat Matrix 1 to 32 */}
                <div className="grid grid-cols-4 gap-2.5 max-w-xs mx-auto py-2">
                  {Array.from({ length: 28 }, (_, i) => {
                    const seatNumber = `${i + 1}`;
                    const isBooked = activeBusForSeatSelection.bookedSeats.includes(seatNumber);
                    const isSelected = selectedSeats.includes(seatNumber);
                    const isFemale = activeBusForSeatSelection.femaleOnlySeats?.includes(seatNumber);

                    return (
                      <button
                        key={seatNumber}
                        type="button"
                        disabled={isBooked}
                        onClick={() => toggleSeatSelection(seatNumber)}
                        className={`h-11 rounded-xl text-xs font-bold transition-all flex flex-col items-center justify-center relative ${
                          isBooked
                            ? 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300'
                            : isSelected
                            ? 'bg-[#D97706] text-white shadow-md scale-105 border-2 border-[#B45309]'
                            : isFemale
                            ? 'bg-pink-100 hover:bg-pink-200 text-pink-900 border border-pink-300'
                            : 'bg-white hover:bg-[#F2EDE4] text-[#3D4A3E] border border-[#E5D9C3]'
                        }`}
                      >
                        <span>{seatNumber}</span>
                        <span className="text-[8px] opacity-70">
                          {isBooked ? 'Booked' : isSelected ? 'Picked' : isFemale ? 'Ladies' : 'Rs.'}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Seat Legend */}
                <div className="flex items-center justify-center gap-3 pt-2 text-[10px] font-bold text-[#8D867C] border-t border-[#E5D9C3]">
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded bg-white border border-[#E5D9C3]" /> Available
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded bg-[#D97706]" /> Selected
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded bg-slate-300" /> Booked
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded bg-pink-200" /> Ladies
                  </span>
                </div>
              </div>

              {/* Checkout Form */}
              <div className="md:col-span-6 space-y-4">
                <form onSubmit={handleConfirmBusBooking} className="space-y-4 text-xs">
                  <div className="p-3 bg-[#F2EDE4] rounded-xl flex justify-between items-center font-bold text-[#3D4A3E]">
                    <span>Selected Seats:</span>
                    <span className="text-[#D97706] font-mono text-sm">
                      {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None selected'}
                    </span>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Passenger Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Full Name as on CNIC"
                      value={passengerName}
                      onChange={(e) => setPassengerName(e.target.value)}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-[#8D867C] mb-1">CNIC Number *</label>
                      <input
                        type="text"
                        required
                        placeholder="37405-1234567-1"
                        value={passengerCnic}
                        onChange={(e) => setPassengerCnic(e.target.value)}
                        className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-[#8D867C] mb-1">WhatsApp Phone *</label>
                      <input
                        type="text"
                        required
                        placeholder="+92 348 4511415"
                        value={passengerPhone}
                        onChange={(e) => setPassengerPhone(e.target.value)}
                        className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                      />
                    </div>
                  </div>

                  {/* Payment and Promo */}
                  <div className="space-y-2 pt-2 border-t border-[#E5D9C3]">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Promo (WELCOME)"
                        value={promoCodeInput}
                        onChange={(e) => setPromoCodeInput(e.target.value)}
                        className="flex-1 uppercase font-mono font-bold bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl px-2.5 py-1.5"
                      />
                      <button
                        type="button"
                        onClick={handleApplyPromo}
                        className="px-3 py-1.5 bg-[#3D4A3E] text-white font-bold rounded-xl"
                      >
                        Apply
                      </button>
                    </div>
                    {appliedPromo && (
                      <span className="text-[10px] text-emerald-700 font-bold block">
                        ✓ Discount Applied: -{formatPKR(appliedPromo.discount)}
                      </span>
                    )}
                    {promoError && <span className="text-[10px] text-rose-700 font-bold block">{promoError}</span>}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Payment Method</label>
                    <select
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value as any)}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2 font-bold"
                    >
                      <option value="EasyPaisa">EasyPaisa Mobile Account</option>
                      <option value="JazzCash">JazzCash Mobile Account</option>
                      <option value="Bank Transfer">1Link Direct Bank Transfer</option>
                      <option value="Cash at Gamba Office">Pay at Gamba Skardu Office</option>
                    </select>
                  </div>

                  {/* Summary & Submit */}
                  <div className="p-3 rounded-2xl bg-[#3D4A3E] text-white flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-[#E5D9C3] block">Total Amount</span>
                      <span className="text-lg font-black font-serif text-[#D97706]">
                        {formatPKR(finalBusTotal)}
                      </span>
                    </div>
                    <button
                      type="submit"
                      disabled={submittingBooking || selectedSeats.length === 0}
                      className="px-6 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl uppercase tracking-wider text-xs shadow-lg transition-all disabled:opacity-50"
                    >
                      {submittingBooking ? 'Booking...' : 'Issue Bus Ticket'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CONFIRMED BUS E-TICKET MODAL */}
      {ticketModalOpen && confirmedBusTicket && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 border border-[#E5D9C3] shadow-2xl relative space-y-6 my-8">
            <button
              type="button"
              onClick={() => setTicketModalOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#F2EDE4] hover:bg-[#E5D9C3] flex items-center justify-center text-[#3D4A3E]"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center space-y-1 pb-3 border-b border-[#E5D9C3]">
              <div className="inline-flex items-center gap-1.5 text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full text-xs font-bold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Official Bus E-Ticket Confirmed
              </div>
              <h3 className="text-xl font-bold font-serif text-[#3D4A3E]">V Travels Bus Boarding Pass</h3>
            </div>

            <div className="bg-[#FDFCF9] rounded-2xl border-2 border-dashed border-[#E5D9C3] p-5 space-y-3 text-xs">
              <div className="flex justify-between items-center pb-2 border-b border-[#E5D9C3]">
                <div>
                  <span className="text-[10px] text-[#8D867C] block uppercase font-bold">Ticket Number</span>
                  <span className="text-base font-mono font-black text-[#D97706]">
                    {confirmedBusTicket.ticketNumber}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-[#8D867C] block uppercase font-bold">Operator</span>
                  <span className="font-bold text-[#3D4A3E]">{confirmedBusTicket.bus.operator}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 py-2">
                <div>
                  <span className="text-[10px] text-[#8D867C] block">Passenger</span>
                  <span className="font-bold text-sm text-[#2D2D2D]">{confirmedBusTicket.passengerName}</span>
                  <span className="text-[10px] text-[#8D867C] block">CNIC: {confirmedBusTicket.passengerCnic}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-[#8D867C] block">Seat Number(s)</span>
                  <span className="font-mono font-black text-lg text-[#D97706]">
                    {confirmedBusTicket.selectedSeats.join(', ')}
                  </span>
                </div>
              </div>

              <div className="p-3 bg-[#F2EDE4] rounded-xl space-y-1">
                <div className="flex justify-between font-bold">
                  <span>From: {confirmedBusTicket.boardingTerminal}</span>
                  <span>Departure: {confirmedBusTicket.bus.departureTime}</span>
                </div>
                <div className="flex justify-between text-[#8D867C]">
                  <span>To: {confirmedBusTicket.droppingTerminal}</span>
                  <span>Date: {confirmedBusTicket.travelDate}</span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-2 font-bold">
                <span>Total Fare Paid:</span>
                <span className="text-base text-[#3D4A3E] font-serif">
                  {formatPKR(confirmedBusTicket.totalAmount)}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="w-full sm:w-auto px-5 py-2.5 bg-[#F2EDE4] hover:bg-[#E5D9C3] text-[#3D4A3E] font-bold rounded-xl text-xs flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4" /> Print Ticket
              </button>

              <a
                href={`https://wa.me/923484511415?text=${encodeURIComponent(
                  `Hello V Travels, my bus ticket number is ${confirmedBusTicket.ticketNumber} for seats ${confirmedBusTicket.selectedSeats.join(', ')} from ${confirmedBusTicket.bus.departureCity} to ${confirmedBusTicket.bus.arrivalCity} on ${confirmedBusTicket.travelDate}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-2.5 bg-[#25D366] text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4" /> WhatsApp Desk
              </a>

              <a
                href="/dashboard"
                className="w-full sm:w-auto px-5 py-2.5 bg-[#D97706] text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2"
              >
                My Bookings
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
