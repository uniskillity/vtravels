import React, { useState, useEffect } from 'react';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/UI/Breadcrumbs';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/api';
import {
  Booking,
  FlightBooking,
  BusBooking,
  HotelRequest,
  TransportRequest,
  VisaApplication
} from '../types';
import { formatPKR } from '../utils/formatters';
import { useToast } from '../components/UI/Toast';
import {
  CalendarCheck,
  Clock,
  MapPin,
  User,
  LogOut,
  CheckCircle,
  AlertCircle,
  Plane,
  Car,
  Building,
  Globe,
  Printer,
  ShieldCheck,
  Search,
  Filter,
  Eye,
  X,
  PhoneCall,
  CheckCircle2
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { user, isAdmin, logout } = useAuth();
  const { showToast } = useToast();

  const [activeCategory, setActiveCategory] = useState<
    'all' | 'flights' | 'buses' | 'tours' | 'hotels' | 'transport' | 'visas'
  >('all');

  // User and Admin Data State
  const [tourBookings, setTourBookings] = useState<Booking[]>([]);
  const [flightBookings, setFlightBookings] = useState<FlightBooking[]>([]);
  const [busBookings, setBusBookings] = useState<BusBooking[]>([]);
  const [hotelRequests, setHotelRequests] = useState<HotelRequest[]>([]);
  const [transportRequests, setTransportRequests] = useState<TransportRequest[]>([]);
  const [visaApplications, setVisaApplications] = useState<VisaApplication[]>([]);
  const [loading, setLoading] = useState(true);

  // Selected E-ticket Modal View
  const [viewingFlightTicket, setViewingFlightTicket] = useState<FlightBooking | null>(null);
  const [viewingBusTicket, setViewingBusTicket] = useState<BusBooking | null>(null);

  const loadAllBookings = async () => {
    setLoading(true);
    try {
      if (isAdmin) {
        // Admin loads all records
        const [tours, flights, buses, hotels, transport, visas] = await Promise.all([
          apiService.getBookings(),
          apiService.getFlightBookings(),
          apiService.getBusBookings(),
          apiService.getHotelRequests(),
          apiService.getTransportRequests(),
          apiService.getVisaApplications()
        ]);
        setTourBookings(tours);
        setFlightBookings(flights);
        setBusBookings(buses);
        setHotelRequests(hotels);
        setTransportRequests(transport);
        setVisaApplications(visas);
      } else if (user) {
        // Customer loads own records
        const [tours, flights, buses, visas] = await Promise.all([
          apiService.getBookings(user.id, user.email),
          apiService.getFlightBookings(user.id, user.email),
          apiService.getBusBookings(user.id, user.email),
          apiService.getVisaApplications(user.id, user.email)
        ]);
        setTourBookings(tours);
        setFlightBookings(flights);
        setBusBookings(buses);
        setVisaApplications(visas);
      }
    } catch (err: any) {
      console.error('Error loading dashboard records:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllBookings();
  }, [user, isAdmin]);

  if (!user) {
    return (
      <div className="bg-[#FDFCF9] min-h-screen pb-20">
        <div className="max-w-md mx-auto px-4 pt-20 text-center space-y-4">
          <h2 className="text-2xl font-bold font-serif text-[#3D4A3E]">Authentication Required</h2>
          <p className="text-xs text-[#8D867C]">Please log in to view your flight tickets, bus seats, and tour bookings.</p>
          <a
            href="/login"
            className="inline-block px-6 py-3 bg-[#D97706] text-white font-bold text-xs uppercase tracking-wider rounded-xl"
          >
            Go to Login
          </a>
        </div>
      </div>
    );
  }

  const totalRecordsCount =
    tourBookings.length +
    flightBookings.length +
    busBookings.length +
    hotelRequests.length +
    transportRequests.length +
    visaApplications.length;

  return (
    <div className="bg-[#FDFCF9] min-h-screen pb-20">
      <SEO title="My Dashboard - V Travels Skardu" description="Manage your flight tickets, bus seats, and tour bookings." />

      {/* HEADER BAR */}
      <div className="bg-[#2A342B] text-[#FDFCF9] py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <Breadcrumbs items={[{ label: 'Dashboard & My Bookings' }]} />
            <h1 className="text-2xl sm:text-3xl font-black font-serif mt-1">
              Welcome, {user.name} {isAdmin && <span className="text-[#D97706] text-sm">(Admin Management)</span>}
            </h1>
            <p className="text-xs text-[#E5D9C3]">{user.email} • {user.phone}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={logout}
              className="px-4 py-2 bg-[#3D4A3E] hover:bg-[#3D4A3E]/80 text-[#E5D9C3] border border-[#E5D9C3]/20 rounded-xl text-xs font-bold flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        {/* Category Navigation Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {[
            { id: 'all', label: 'All Records', count: totalRecordsCount },
            { id: 'flights', label: 'Flight E-Tickets', count: flightBookings.length, icon: Plane },
            { id: 'buses', label: 'Bus Tickets', count: busBookings.length, icon: Car },
            { id: 'tours', label: 'Tour Packages', count: tourBookings.length, icon: CalendarCheck },
            { id: 'hotels', label: 'Hotels', count: hotelRequests.length, icon: Building },
            { id: 'transport', label: '4x4 Transport', count: transportRequests.length, icon: Car },
            { id: 'visas', label: 'Visas', count: visaApplications.length, icon: Globe }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? 'bg-[#3D4A3E] text-white shadow-xs'
                  : 'bg-white border border-[#E5D9C3] text-[#3D4A3E] hover:bg-[#F2EDE4]'
              }`}
            >
              <span>{cat.label}</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#F2EDE4] text-[#3D4A3E]">
                {cat.count}
              </span>
            </button>
          ))}
        </div>

        {/* LOADING INDICATOR */}
        {loading ? (
          <div className="bg-white p-12 rounded-3xl border border-[#E5D9C3] text-center space-y-3">
            <div className="w-8 h-8 border-3 border-[#D97706] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs text-[#8D867C]">Loading your bookings and tickets...</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* 1. FLIGHT BOOKINGS SECTION */}
            {(activeCategory === 'all' || activeCategory === 'flights') && flightBookings.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-base font-bold font-serif text-[#3D4A3E] flex items-center gap-2">
                  <Plane className="w-4 h-4 text-[#D97706]" /> Flight E-Tickets & Boarding Passes
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {flightBookings.map((flight) => (
                    <div
                      key={flight.id}
                      className="bg-white p-5 rounded-2xl border border-[#E5D9C3] shadow-xs space-y-3 flex flex-col justify-between"
                    >
                      <div className="space-y-2">
                        <div className="flex justify-between items-center pb-2 border-b border-[#E5D9C3]/70">
                          <div>
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8D867C] block">
                              PNR
                            </span>
                            <span className="text-base font-mono font-black text-[#D97706]">{flight.pnr}</span>
                          </div>
                          <span className="text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800">
                            {flight.bookingStatus}
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-xs pt-1 font-bold text-[#3D4A3E]">
                          <span>
                            {flight.flight.departureCity} ({flight.flight.departureAirportCode}) ➔ {flight.flight.arrivalCity} (
                            {flight.flight.arrivalAirportCode})
                          </span>
                          <span className="text-[#8D867C] font-mono">{flight.flight.flightNumber}</span>
                        </div>

                        <p className="text-xs text-[#8D867C]">
                          Date: <strong>{flight.departureDate}</strong> at {flight.flight.departureTime} • Travelers:{' '}
                          {flight.passengers.length}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#E5D9C3]/60 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-[#8D867C] uppercase font-bold block">Total Amount</span>
                          <span className="text-sm font-black font-serif text-[#3D4A3E]">
                            {formatPKR(flight.totalAmount)}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setViewingFlightTicket(flight)}
                          className="px-3.5 py-1.5 bg-[#3D4A3E] hover:bg-[#D97706] text-white font-bold rounded-xl text-xs flex items-center gap-1.5 transition-all"
                        >
                          <Eye className="w-3.5 h-3.5" /> View E-Ticket
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 2. BUS BOOKINGS SECTION */}
            {(activeCategory === 'all' || activeCategory === 'buses') && busBookings.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-base font-bold font-serif text-[#3D4A3E] flex items-center gap-2">
                  <Car className="w-4 h-4 text-[#D97706]" /> Bus Tickets & Seat Confirmations
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {busBookings.map((bus) => (
                    <div
                      key={bus.id}
                      className="bg-white p-5 rounded-2xl border border-[#E5D9C3] shadow-xs space-y-3 flex flex-col justify-between"
                    >
                      <div className="space-y-2">
                        <div className="flex justify-between items-center pb-2 border-b border-[#E5D9C3]/70">
                          <div>
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8D867C] block">
                              Ticket No
                            </span>
                            <span className="text-sm font-mono font-black text-[#D97706]">{bus.ticketNumber}</span>
                          </div>
                          <span className="text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800">
                            {bus.bookingStatus}
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-xs pt-1 font-bold text-[#3D4A3E]">
                          <span>{bus.bus.operator}</span>
                          <span className="text-[#D97706] font-mono">Seats: {bus.selectedSeats.join(', ')}</span>
                        </div>

                        <p className="text-xs text-[#8D867C]">
                          {bus.boardingTerminal} ➔ {bus.droppingTerminal} on <strong>{bus.travelDate}</strong>
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#E5D9C3]/60 flex items-center justify-between">
                        <span className="text-sm font-black font-serif text-[#3D4A3E]">
                          {formatPKR(bus.totalAmount)}
                        </span>

                        <button
                          type="button"
                          onClick={() => setViewingBusTicket(bus)}
                          className="px-3.5 py-1.5 bg-[#3D4A3E] hover:bg-[#D97706] text-white font-bold rounded-xl text-xs flex items-center gap-1.5 transition-all"
                        >
                          <Eye className="w-3.5 h-3.5" /> View Ticket
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. TOUR BOOKINGS SECTION */}
            {(activeCategory === 'all' || activeCategory === 'tours') && tourBookings.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-base font-bold font-serif text-[#3D4A3E] flex items-center gap-2">
                  <CalendarCheck className="w-4 h-4 text-[#D97706]" /> Tour Package Bookings
                </h3>
                <div className="space-y-3">
                  {tourBookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="bg-white p-5 rounded-2xl border border-[#E5D9C3] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-black text-[#D97706] bg-[#F2EDE4] px-2.5 py-0.5 rounded-md">
                            Ref: {booking.reference}
                          </span>
                          <span className="text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800">
                            {booking.status}
                          </span>
                        </div>
                        <h4 className="text-base font-bold font-serif text-[#2D2D2D]">{booking.tourTitle}</h4>
                        <p className="text-xs text-[#8D867C]">
                          Travel Date: <strong>{booking.travelDate}</strong> • Pickup: {booking.pickupLocation} •
                          Travelers: {booking.adults + booking.children}
                        </p>
                      </div>

                      <div className="text-right border-t md:border-t-0 pt-3 md:pt-0 border-[#E5D9C3]">
                        <span className="text-[10px] font-bold text-[#8D867C] uppercase tracking-wider block">
                          Total Cost
                        </span>
                        <span className="text-xl font-black font-serif text-[#3D4A3E]">
                          {formatPKR(booking.totalAmount)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. VISA APPLICATIONS SECTION */}
            {(activeCategory === 'all' || activeCategory === 'visas') && visaApplications.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-base font-bold font-serif text-[#3D4A3E] flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#D97706]" /> Visa Applications
                </h3>
                <div className="space-y-3">
                  {visaApplications.map((visa) => (
                    <div
                      key={visa.id}
                      className="bg-white p-5 rounded-2xl border border-[#E5D9C3] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-black text-[#D97706] bg-[#F2EDE4] px-2.5 py-0.5 rounded-md">
                            Ref: {visa.reference}
                          </span>
                          <span className="text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-800">
                            {visa.status}
                          </span>
                        </div>
                        <h4 className="text-base font-bold font-serif text-[#2D2D2D]">
                          {visa.country} ({visa.visaType})
                        </h4>
                        <p className="text-xs text-[#8D867C]">
                          Applicant: <strong>{visa.applicantName}</strong> (Passport: {visa.passportNumber}) • Travel:{' '}
                          {visa.travelDate}
                        </p>
                      </div>

                      <div className="text-right">
                        <span className="text-lg font-black font-serif text-[#3D4A3E]">
                          {formatPKR(visa.totalAmount)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Empty State */}
            {totalRecordsCount === 0 && (
              <div className="bg-white p-12 rounded-3xl border border-[#E5D9C3] text-center space-y-4">
                <Plane className="w-12 h-12 text-[#8D867C] mx-auto opacity-30" />
                <h3 className="text-lg font-bold font-serif text-[#3D4A3E]">No Active Bookings Yet</h3>
                <p className="text-xs text-[#8D867C] max-w-sm mx-auto">
                  Search flights to Skardu, reserve bus seats, or explore tour packages to get started.
                </p>
                <div className="flex justify-center gap-3 pt-2">
                  <a
                    href="https://docs.google.com/forms/d/e/1FAIpQLSdUFPouNoiypBo8sTesugBspe_KnePnmUC6ph6JkoZ7r-WQYQ/viewform?pli=1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition"
                  >
                    Book Now
                  </a>
                  <a
                    href="/airline-tickets"
                    className="px-5 py-2.5 bg-[#3D4A3E] hover:bg-[#2A342B] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition"
                  >
                    Search Flights
                  </a>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* POPUP: FLIGHT E-TICKET VIEW MODAL */}
      {viewingFlightTicket && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-[#E5D9C3] shadow-2xl relative space-y-6 my-8">
            <button
              type="button"
              onClick={() => setViewingFlightTicket(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#F2EDE4] hover:bg-[#E5D9C3] flex items-center justify-center text-[#3D4A3E]"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center space-y-1 pb-3 border-b border-[#E5D9C3]">
              <div className="inline-flex items-center gap-1.5 text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full text-xs font-bold">
                <CheckCircle2 className="w-4 h-4" /> Flight Ticket Confirmed
              </div>
              <h3 className="text-xl font-bold font-serif text-[#3D4A3E]">V Travels Domestic Boarding Pass</h3>
            </div>

            <div className="bg-[#FDFCF9] rounded-2xl border-2 border-dashed border-[#E5D9C3] p-5 space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-[#E5D9C3]">
                <div>
                  <span className="text-[10px] text-[#8D867C] uppercase font-bold block">PNR</span>
                  <span className="text-xl font-mono font-black text-[#D97706]">{viewingFlightTicket.pnr}</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#8D867C] uppercase font-bold block">Flight No</span>
                  <span className="text-sm font-bold text-[#3D4A3E]">{viewingFlightTicket.flight.flightNumber}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center py-2">
                <div>
                  <span className="text-xs text-[#8D867C] block">{viewingFlightTicket.flight.departureCity}</span>
                  <span className="text-2xl font-black font-serif text-[#3D4A3E]">
                    {viewingFlightTicket.flight.departureAirportCode}
                  </span>
                  <span className="text-xs font-bold">{viewingFlightTicket.flight.departureTime}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-[#8D867C] block">{viewingFlightTicket.departureDate}</span>
                  <Plane className="w-4 h-4 mx-auto text-[#D97706]" />
                </div>
                <div>
                  <span className="text-xs text-[#8D867C] block">{viewingFlightTicket.flight.arrivalCity}</span>
                  <span className="text-2xl font-black font-serif text-[#3D4A3E]">
                    {viewingFlightTicket.flight.arrivalAirportCode}
                  </span>
                  <span className="text-xs font-bold">{viewingFlightTicket.flight.arrivalTime}</span>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-[#E5D9C3] text-xs">
                <span className="font-bold text-[#8D867C] text-[10px] uppercase block">Passengers</span>
                {viewingFlightTicket.passengers.map((p, i) => (
                  <div key={i} className="flex justify-between items-center bg-white p-2 rounded-xl border border-[#E5D9C3]">
                    <span className="font-bold">
                      {p.title} {p.firstName} {p.lastName}
                    </span>
                    <span className="font-mono font-bold bg-[#F2EDE4] px-2 py-0.5 rounded text-[#3D4A3E]">
                      Seat: {p.seatNumber || 'Check-in'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-5 py-2.5 bg-[#F2EDE4] text-[#3D4A3E] font-bold rounded-xl text-xs flex items-center gap-2"
              >
                <Printer className="w-4 h-4" /> Print Ticket
              </button>
            </div>
          </div>
        </div>
      )}

      {/* POPUP: BUS TICKET VIEW MODAL */}
      {viewingBusTicket && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 border border-[#E5D9C3] shadow-2xl relative space-y-6 my-8">
            <button
              type="button"
              onClick={() => setViewingBusTicket(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#F2EDE4] hover:bg-[#E5D9C3] flex items-center justify-center text-[#3D4A3E]"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center space-y-1 pb-3 border-b border-[#E5D9C3]">
              <h3 className="text-xl font-bold font-serif text-[#3D4A3E]">Bus Boarding Voucher</h3>
              <p className="text-xs text-[#8D867C]">{viewingBusTicket.bus.operator}</p>
            </div>

            <div className="bg-[#FDFCF9] rounded-2xl border-2 border-dashed border-[#E5D9C3] p-5 space-y-3 text-xs">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-[10px] text-[#8D867C] block uppercase font-bold">Ticket Number</span>
                  <span className="text-base font-mono font-black text-[#D97706]">{viewingBusTicket.ticketNumber}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-[#8D867C] block uppercase font-bold">Seats</span>
                  <span className="text-base font-mono font-black text-[#3D4A3E]">
                    {viewingBusTicket.selectedSeats.join(', ')}
                  </span>
                </div>
              </div>

              <div className="p-3 bg-[#F2EDE4] rounded-xl space-y-1">
                <p>
                  <strong>Route:</strong> {viewingBusTicket.boardingTerminal} ➔ {viewingBusTicket.droppingTerminal}
                </p>
                <p>
                  <strong>Departure Date:</strong> {viewingBusTicket.travelDate} at {viewingBusTicket.bus.departureTime}
                </p>
                <p>
                  <strong>Passenger:</strong> {viewingBusTicket.passengerName} (CNIC: {viewingBusTicket.passengerCnic})
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-5 py-2.5 bg-[#F2EDE4] text-[#3D4A3E] font-bold rounded-xl text-xs flex items-center gap-2"
              >
                <Printer className="w-4 h-4" /> Print Ticket
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
