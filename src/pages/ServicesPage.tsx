import React, { useState, useEffect } from 'react';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/UI/Breadcrumbs';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { useToast } from '../components/UI/Toast';
import { FlightBookingModule } from '../components/Search/FlightBookingModule';
import { BusBookingModule } from '../components/Search/BusBookingModule';
import { HotelBookingModule } from '../components/Search/HotelBookingModule';
import { TransportBookingModule } from '../components/Search/TransportBookingModule';
import { VisaServicesModule } from '../components/Search/VisaServicesModule';
import { apiService } from '../services/api';
import {
  Plane,
  Building,
  Car,
  Sparkles,
  Globe,
  HelpCircle,
  PhoneCall,
  CheckCircle2,
  Send,
  MapPin,
  Calendar,
  Users
} from 'lucide-react';

interface ServicePageProps {
  type: 'airline' | 'hotel' | 'transport' | 'custom-trip' | 'visa' | 'bus';
}

export const ServicePage: React.FC<ServicePageProps> = ({ type: initialType }) => {
  const { showToast } = useToast();

  // Search parameters from URL
  const [searchParams, setSearchParams] = useState<any>({});
  const [activeTab, setActiveTab] = useState<'airline' | 'bus' | 'hotel' | 'transport' | 'visa' | 'custom-trip'>(
    initialType === 'bus' ? 'bus' : initialType === 'visa' ? 'visa' : initialType
  );
  const [showInquiryForm, setShowInquiryForm] = useState(false);

  // Manual Inquiry Form State
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [passengers, setPassengers] = useState(2);
  const [departureCity, setDepartureCity] = useState('Islamabad');
  const [destination, setDestination] = useState('Skardu');
  const [vehicleType, setVehicleType] = useState('Toyota Prado 4x4');
  const [hotelCategory, setHotelCategory] = useState('4 Star Luxury Resort');
  const [duration, setDuration] = useState('5 Days / 4 Nights');
  const [budget, setBudget] = useState('Standard');
  const [notes, setNotes] = useState('');
  const [submittingInquiry, setSubmittingInquiry] = useState(false);
  const [inquirySuccessRef, setInquirySuccessRef] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const parsed: any = {};

    const tripType = params.get('tripType');
    const from = params.get('from');
    const to = params.get('to') || params.get('destination');
    const date = params.get('date');
    const returnDate = params.get('returnDate');
    const adults = params.get('adults');
    const children = params.get('children');
    const cabin = params.get('cabin');
    const directOnly = params.get('directOnly') === 'true';
    const mode = params.get('mode');

    if (tripType) parsed.tripType = tripType;
    if (from) {
      parsed.from = from;
      setDepartureCity(from);
    }
    if (to) {
      parsed.to = to;
      setDestination(to);
    }
    if (date) {
      parsed.date = date;
      setTravelDate(date);
    }
    if (returnDate) parsed.returnDate = returnDate;
    if (adults) parsed.adults = Number(adults);
    if (children) parsed.children = Number(children);
    if (cabin) parsed.cabin = cabin;
    parsed.directOnly = directOnly;

    setSearchParams(parsed);

    if (mode === 'bus' || window.location.pathname.includes('bus')) {
      setActiveTab('bus');
    } else if (window.location.pathname.includes('visa')) {
      setActiveTab('visa');
    } else if (window.location.pathname.includes('hotel')) {
      setActiveTab('hotel');
    } else if (window.location.pathname.includes('transport')) {
      setActiveTab('transport');
    } else if (window.location.pathname.includes('custom-trip')) {
      setActiveTab('custom-trip');
    } else {
      setActiveTab(initialType === 'bus' ? 'bus' : initialType === 'visa' ? 'visa' : initialType);
    }
  }, [initialType]);

  const titles: Record<string, string> = {
    airline: 'Domestic Flight Booking & Schedules (Skardu / Gilgit)',
    bus: 'Intercity Bus Tickets to Skardu & Gilgit',
    hotel: 'Skardu & Gilgit-Baltistan Hotels & Resorts',
    transport: 'Private 4x4 Prado & Mountain Fleet Rentals',
    visa: 'Worldwide Visa Consultancy & E-Visa Services',
    'custom-trip': 'Design Your Customized Gilgit-Baltistan Itinerary'
  };

  const descriptions: Record<string, string> = {
    airline: 'Compare live fares and book official PIA, Airblue, and Fly Jinnah flights to Skardu (KDU) and Gilgit (GIL) with instant E-Ticket confirmation.',
    bus: 'Executive AC & Sleeper buses between Islamabad, Lahore, and Skardu via Jaglot Expressway.',
    hotel: 'Verified partner rates for Shangrila Resort, Serena Shigar Fort, Khaplu Palace, and Byarsa Hotel Skardu.',
    transport: 'Rent high-clearance Toyota Prado 4x4, Land Cruiser V8, and Hiace Grand Cabin with native mountain drivers.',
    visa: 'Online tourist visa and Umrah visa processing for UAE, Saudi Arabia, Turkey, Malaysia, Azerbaijan, and Thailand.',
    'custom-trip': 'Craft a bespoke private itinerary matching your travel dates, group size, and preferred mountain destinations.'
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) {
      showToast('error', 'Required Fields Missing', 'Please enter your Name and Phone / WhatsApp number.');
      return;
    }

    setSubmittingInquiry(true);
    try {
      if (activeTab === 'airline') {
        const res = await apiService.createAirlineRequest({
          passengerName: customerName,
          phone: customerPhone,
          email: customerEmail || 'guest@vtravels.com',
          departureDate: travelDate || 'Flexible',
          passengers,
          departureCity,
          arrivalCity: destination,
          specialRequirements: notes
        });
        setInquirySuccessRef(res.request.reference);
      } else if (activeTab === 'hotel') {
        const res = await apiService.createHotelRequest({
          customerName,
          phone: customerPhone,
          email: customerEmail || 'guest@vtravels.com',
          destination,
          checkIn: travelDate || 'Flexible',
          checkOut: 'Next week',
          guests: passengers,
          rooms: 1,
          hotelPreference: hotelCategory as any,
          notes
        });
        setInquirySuccessRef(res.request.reference);
      } else if (activeTab === 'transport' || activeTab === 'bus') {
        const res = await apiService.createTransportRequest({
          customerName,
          phone: customerPhone,
          email: customerEmail || 'guest@vtravels.com',
          pickupLocation: departureCity,
          dropLocation: destination,
          travelDate: travelDate || 'Flexible',
          passengers,
          vehicleType,
          specialRequirements: notes
        });
        setInquirySuccessRef(res.request.reference);
      } else {
        const res = await apiService.createCustomTripRequest({
          customerName,
          customerPhone,
          customerEmail: customerEmail || 'guest@vtravels.com',
          travelDate: travelDate || 'Flexible',
          duration,
          travelersCount: passengers,
          budget,
          destinations: [destination],
          notes
        });
        setInquirySuccessRef(res.request.id);
      }

      showToast('success', 'Inquiry Received', 'Our Gamba Skardu team has received your request.');
    } catch (err: any) {
      showToast('error', 'Submission Failed', err.message || 'Error submitting inquiry.');
    } finally {
      setSubmittingInquiry(false);
    }
  };

  return (
    <div className="bg-[#FDFCF9] min-h-screen pb-20">
      <SEO title={`${titles[activeTab]} - V Travels Skardu`} description={descriptions[activeTab]} />

      {/* HEADER SECTION */}
      <div className="bg-[#2A342B] text-[#FDFCF9] py-10 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-3 relative z-10">
          <Breadcrumbs items={[{ label: titles[activeTab] }]} />
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-4xl font-black font-serif">{titles[activeTab]}</h1>
              <p className="text-xs sm:text-sm text-[#E5D9C3] max-w-2xl mt-1">{descriptions[activeTab]}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
              {activeTab === 'airline' && (
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSdUFPouNoiypBo8sTesugBspe_KnePnmUC6ph6JkoZ7r-WQYQ/viewform?pli=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-md shadow-[#D97706]/30 uppercase tracking-wider transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Book Now (Official Form)</span>
                </a>
              )}

              {/* Switch to manual quotation assistance if desired */}
              <button
                type="button"
                onClick={() => setShowInquiryForm(!showInquiryForm)}
                className="px-4 py-2.5 bg-[#3D4A3E] hover:bg-[#3D4A3E]/80 text-[#E5D9C3] border border-[#E5D9C3]/30 rounded-xl text-xs font-bold flex items-center gap-2 transition-all"
              >
                <HelpCircle className="w-4 h-4 text-[#D97706]" />
                <span>{showInquiryForm ? 'Return to Live Search' : 'Custom Agency Quotation'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* TOP NAVIGATION TABS */}
      <div className="bg-white border-b border-[#E5D9C3] sticky top-20 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 overflow-x-auto">
          <div className="flex space-x-2 py-3 min-w-max">
            <button
              type="button"
              onClick={() => {
                setActiveTab('airline');
                setShowInquiryForm(false);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                activeTab === 'airline'
                  ? 'bg-[#3D4A3E] text-white shadow-xs'
                  : 'text-[#3D4A3E] hover:bg-[#F2EDE4]'
              }`}
            >
              <Plane className="w-4 h-4 text-[#D97706]" /> Flights & Airline Tickets
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('bus');
                setShowInquiryForm(false);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                activeTab === 'bus'
                  ? 'bg-[#3D4A3E] text-white shadow-xs'
                  : 'text-[#3D4A3E] hover:bg-[#F2EDE4]'
              }`}
            >
              <Car className="w-4 h-4 text-[#D97706]" /> Intercity Bus Tickets
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('hotel');
                setShowInquiryForm(false);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                activeTab === 'hotel'
                  ? 'bg-[#3D4A3E] text-white shadow-xs'
                  : 'text-[#3D4A3E] hover:bg-[#F2EDE4]'
              }`}
            >
              <Building className="w-4 h-4 text-[#D97706]" /> Hotels & Resorts
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('transport');
                setShowInquiryForm(false);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                activeTab === 'transport'
                  ? 'bg-[#3D4A3E] text-white shadow-xs'
                  : 'text-[#3D4A3E] hover:bg-[#F2EDE4]'
              }`}
            >
              <Car className="w-4 h-4 text-[#D97706]" /> 4x4 Prado & Fleet
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('visa');
                setShowInquiryForm(false);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                activeTab === 'visa'
                  ? 'bg-[#3D4A3E] text-white shadow-xs'
                  : 'text-[#3D4A3E] hover:bg-[#F2EDE4]'
              }`}
            >
              <Globe className="w-4 h-4 text-[#D97706]" /> Visa Consultancy
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('custom-trip');
                setShowInquiryForm(false);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                activeTab === 'custom-trip'
                  ? 'bg-[#3D4A3E] text-white shadow-xs'
                  : 'text-[#3D4A3E] hover:bg-[#F2EDE4]'
              }`}
            >
              <Sparkles className="w-4 h-4 text-[#D97706]" /> Custom Trip Planner
            </button>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {showInquiryForm ? (
          /* MANUAL AGENCY INQUIRY FORM */
          <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-[#E5D9C3] shadow-md space-y-6">
            {inquirySuccessRef ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#3D4A3E] text-[#FDFCF9] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8 text-[#D97706]" />
                </div>
                <h3 className="text-2xl font-bold font-serif text-[#3D4A3E]">Inquiry Request Dispatched!</h3>
                <p className="text-xs text-[#8D867C] max-w-md mx-auto leading-relaxed">
                  Thank you, {customerName}. Your quotation inquiry (Ref: {inquirySuccessRef}) is assigned to V Travels desk in Gamba Bazar, Skardu.
                </p>
                <div className="flex justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setInquirySuccessRef(null);
                      setShowInquiryForm(false);
                    }}
                    className="px-6 py-2.5 bg-[#3D4A3E] text-white font-bold rounded-xl text-xs"
                  >
                    Back to Live Modules
                  </button>
                  <a
                    href={`https://wa.me/923484511415?text=${encodeURIComponent(
                      `Hello V Travels, I submitted custom inquiry ${inquirySuccessRef} for ${activeTab}. Please provide quotation.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 bg-[#25D366] text-white font-bold rounded-xl text-xs flex items-center gap-2"
                  >
                    <PhoneCall className="w-4 h-4" /> WhatsApp Desk
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-4 text-xs">
                <div className="space-y-1 border-b border-[#E5D9C3] pb-3">
                  <h2 className="text-lg font-bold font-serif text-[#3D4A3E]">
                    Request Custom Agency Quotation ({activeTab.toUpperCase()})
                  </h2>
                  <p className="text-[#8D867C]">
                    Need group discounts, special corporate invoicing, or custom multi-valley routing? Submit below.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Mohammad Ali"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">WhatsApp / Phone *</label>
                    <input
                      type="text"
                      required
                      placeholder="+92 348 4511415"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Email</label>
                    <input
                      type="email"
                      placeholder="name@gmail.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Travel Date</label>
                    <input
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Total Travelers</label>
                    <input
                      type="number"
                      min={1}
                      max={50}
                      value={passengers}
                      onChange={(e) => setPassengers(Number(e.target.value))}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[#8D867C] mb-1">
                    Special Requirements / Destinations
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Provide any specific requests, preferred airlines, hotel standards, or itinerary ideas..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-3 font-medium"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowInquiryForm(false)}
                    className="px-5 py-2.5 bg-[#F2EDE4] text-[#3D4A3E] font-bold rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submittingInquiry}
                    className="px-6 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl uppercase tracking-wider text-xs shadow-md transition-all"
                  >
                    {submittingInquiry ? 'Sending...' : 'Submit Inquiry'}
                  </button>
                </div>
              </form>
            )}
          </div>
        ) : (
          /* LIVE MODULE RENDERING */
          <div>
            {activeTab === 'airline' && (
              <FlightBookingModule initialSearchParams={searchParams} />
            )}

            {activeTab === 'bus' && (
              <BusBookingModule initialSearchParams={searchParams} />
            )}

            {activeTab === 'hotel' && (
              <HotelBookingModule />
            )}

            {activeTab === 'transport' && (
              <TransportBookingModule />
            )}

            {activeTab === 'visa' && (
              <VisaServicesModule />
            )}

            {activeTab === 'custom-trip' && (
              /* CUSTOM TRIP BUILDER */
              <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-[#E5D9C3] shadow-md space-y-8">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#D97706]">
                    Bespoke Mountain Journeys
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black font-serif text-[#3D4A3E]">
                    Custom Itinerary Builder for Gilgit-Baltistan
                  </h2>
                  <p className="text-xs sm:text-sm text-[#8D867C] mt-1">
                    Select your dream valleys, vehicle standard, hotel class, and dates. Our native Skardu tour coordinators will construct a day-by-day personalized quotation.
                  </p>
                </div>

                <form onSubmit={handleInquirySubmit} className="space-y-6 text-xs">
                  {/* Valleys checkboxes */}
                  <div className="space-y-2">
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C]">
                      Select Desired Destinations
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {[
                        'Skardu Valley (Shangrila, Katpana)',
                        'Deosai National Park & Sheosar Lake',
                        'Shigar Valley & Serena Fort',
                        'Khaplu Palace & Ghanche',
                        'Hunza Valley (Attabad, Passu)',
                        'Fairy Meadows & Nanga Parbat'
                      ].map((loc, i) => (
                        <label
                          key={i}
                          className="flex items-center gap-2 p-3 bg-[#FDFCF9] hover:bg-[#F2EDE4] border border-[#E5D9C3] rounded-xl cursor-pointer font-bold text-[#3D4A3E]"
                        >
                          <input type="checkbox" defaultChecked={i < 3} className="accent-[#D97706]" />
                          <span>{loc}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Trip Style & Duration */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Trip Duration</label>
                      <select
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                      >
                        <option value="4 Days / 3 Nights">4 Days / 3 Nights</option>
                        <option value="5 Days / 4 Nights">5 Days / 4 Nights (Popular)</option>
                        <option value="7 Days / 6 Nights">7 Days / 6 Nights (Grand Skardu)</option>
                        <option value="10 Days / 9 Nights">10 Days / 9 Nights (Skardu + Hunza)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Vehicle Preference</label>
                      <select
                        value={vehicleType}
                        onChange={(e) => setVehicleType(e.target.value)}
                        className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                      >
                        <option value="Toyota Prado 4x4 (Sunroof)">Toyota Prado 4x4 (Sunroof)</option>
                        <option value="Toyota Land Cruiser V8">Toyota Land Cruiser V8</option>
                        <option value="Toyota Hiace Grand Cabin">Toyota Hiace Grand Cabin</option>
                        <option value="Coaster Saloon 22-Seater">Coaster Saloon 22-Seater</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Hotel Category</label>
                      <select
                        value={hotelCategory}
                        onChange={(e) => setHotelCategory(e.target.value)}
                        className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                      >
                        <option value="5-Star Luxury & Heritage Palaces">5-Star Luxury & Heritage Palaces</option>
                        <option value="4-Star Deluxe Resorts">4-Star Deluxe Resorts</option>
                        <option value="3-Star Standard Family Hotels">3-Star Standard Family Hotels</option>
                        <option value="Budget Clean Guest Houses">Budget Clean Guest Houses</option>
                      </select>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-[#E5D9C3]">
                    <div>
                      <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Full Name"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-[#8D867C] mb-1">WhatsApp Phone *</label>
                      <input
                        type="text"
                        required
                        placeholder="+92 348 4511415"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Estimated Travel Date</label>
                      <input
                        type="date"
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                        className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                      />
                    </div>
                  </div>

                  <div className="p-4 bg-[#3D4A3E] rounded-2xl text-white flex items-center justify-between">
                    <div>
                      <span className="text-xs text-[#E5D9C3] block">Direct Local Skardu Coordination</span>
                      <span className="text-sm font-bold text-white">Free customized itinerary within 2 hours</span>
                    </div>
                    <button
                      type="submit"
                      disabled={submittingInquiry}
                      className="px-8 py-3 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl uppercase tracking-wider text-xs shadow-lg transition-all"
                    >
                      {submittingInquiry ? 'Submitting...' : 'Request Custom Itinerary'}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}
      </div>

      <WhatsAppButton />
    </div>
  );
};
