import React, { useState } from 'react';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/UI/Breadcrumbs';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { useToast } from '../components/UI/Toast';
import { apiService } from '../services/api';
import { Plane, Building, Car, Sparkles, Send, CheckCircle2 } from 'lucide-react';

interface ServicePageProps {
  type: 'airline' | 'hotel' | 'transport' | 'custom-trip';
}

export const ServicePage: React.FC<ServicePageProps> = ({ type }) => {
  const { showToast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  // Form Fields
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

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromParam = params.get('from');
    const toParam = params.get('to') || params.get('destination');
    const dateParam = params.get('date');
    const passengersParam = params.get('passengers') || params.get('guests');
    const hotelParam = params.get('hotel');
    const vehicleParam = params.get('vehicle');
    const durationParam = params.get('duration');

    if (fromParam) setDepartureCity(fromParam);
    if (toParam) setDestination(toParam);
    if (dateParam) setTravelDate(dateParam);
    if (passengersParam && !isNaN(Number(passengersParam))) setPassengers(Number(passengersParam));
    if (hotelParam) setNotes((prev) => (prev ? `${prev} | Hotel requested: ${hotelParam}` : `Hotel requested: ${hotelParam}`));
    if (vehicleParam) setVehicleType(vehicleParam);
    if (durationParam) setDuration(durationParam);
  }, []);

  const titles = {
    airline: 'Skardu & Gilgit Airline Ticketing Assistance',
    hotel: 'Hotel & Resort Reservation Assistance in Gilgit-Baltistan',
    transport: '4x4 Prado & Mountain Transport Rentals Skardu',
    'custom-trip': 'Design Your Customized Gilgit-Baltistan Itinerary'
  };

  const descriptions = {
    airline: 'Book domestic flights from Islamabad, Lahore, or Karachi to Skardu & Gilgit Airports through local agency seats.',
    hotel: 'Reserve top-rated luxury heritage hotels, Shangrila resorts, and cozy alpine guest houses with native discount rates.',
    transport: 'Rent private Toyota Prado 4x4s, Hiace Grand Cabins, and Coaster saloons equipped for Karakoram Highway & Deosai roads.',
    'custom-trip': 'Build a personalized tour tailored to your dates, budget, group size, and favorite destinations across Northern Pakistan.'
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) {
      showToast('error', 'Required Fields Missing', 'Please enter your Name and Phone / WhatsApp number.');
      return;
    }

    setSubmitting(true);
    try {
      if (type === 'airline') {
        const res = await apiService.createAirlineRequest({
          customerName, customerPhone, customerEmail, travelDate, passengers, departureCity, arrivalCity: destination, notes
        });
        setSubmittedRef(res.request.id);
      } else if (type === 'hotel') {
        const res = await apiService.createHotelRequest({
          customerName, customerPhone, customerEmail, destination, checkInDate: travelDate, durationDays: 4, hotelCategory, notes
        });
        setSubmittedRef(res.request.id);
      } else if (type === 'transport') {
        const res = await apiService.createTransportRequest({
          customerName, customerPhone, customerEmail, vehicleType, travelDate, durationDays: 5, pickupLocation: departureCity, destination, notes
        });
        setSubmittedRef(res.request.id);
      } else {
        const res = await apiService.createCustomTripRequest({
          customerName, customerPhone, customerEmail, travelDate, duration, travelersCount: passengers, budget, destinations: [destination], notes
        });
        setSubmittedRef(res.request.id);
      }

      showToast('success', 'Request Submitted', 'Our Skardu desk will contact you shortly.');
    } catch (err: any) {
      showToast('error', 'Submission Failed', err.message || 'Error submitting request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FDFCF9] min-h-screen pb-20">
      <SEO title={titles[type]} description={descriptions[type]} />

      <div className="bg-[#2A342B] text-[#FDFCF9] py-12 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-3 relative z-10">
          <Breadcrumbs items={[{ label: titles[type] }]} />
          <h1 className="text-2xl sm:text-4xl font-black font-serif">{titles[type]}</h1>
          <p className="text-xs sm:text-sm text-[#E5D9C3] max-w-2xl">{descriptions[type]}</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 pt-10">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5D9C3] shadow-md space-y-6">
          {submittedRef ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#3D4A3E] text-[#FDFCF9] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 text-[#D97706]" />
              </div>
              <h3 className="text-2xl font-bold font-serif text-[#3D4A3E]">Request Received!</h3>
              <p className="text-xs text-[#8D867C] max-w-md mx-auto leading-relaxed">
                Thank you, {customerName}. Your inquiry has been dispatched directly to V Travels office in Gamba Bazar, Skardu. We will reach out on {customerPhone} via call or WhatsApp.
              </p>
              <a
                href="/"
                className="inline-block px-6 py-3 bg-[#D97706] hover:bg-[#B45309] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md"
              >
                Back to Home Page
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="space-y-1 border-b border-[#E5D9C3] pb-3">
                <h2 className="text-lg font-bold font-serif text-[#3D4A3E]">Enter Inquiry Details</h2>
                <p className="text-[#8D867C]">Complete this quick form for instant assistance from Skardu experts.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#2D2D2D] mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mohammad Ali"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3.5 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#2D2D2D] mb-1">Phone / WhatsApp Number *</label>
                  <input
                    type="text"
                    required
                    placeholder="+92 348 4511415"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3.5 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#2D2D2D] mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="name@gmail.com"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3.5 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#2D2D2D] mb-1">Desired Travel Date</label>
                  <input
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3.5 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                  />
                </div>
              </div>

              {type === 'airline' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-bold text-[#2D2D2D] mb-1">Departure City</label>
                    <select
                      value={departureCity}
                      onChange={(e) => setDepartureCity(e.target.value)}
                      className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3 py-2.5 font-semibold"
                    >
                      <option value="Islamabad">Islamabad (ISB)</option>
                      <option value="Lahore">Lahore (LHE)</option>
                      <option value="Karachi">Karachi (KHI)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-[#2D2D2D] mb-1">Arrival Airport</label>
                    <select
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3 py-2.5 font-semibold"
                    >
                      <option value="Skardu">Skardu Airport (KDU)</option>
                      <option value="Gilgit">Gilgit Airport (GIL)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-[#2D2D2D] mb-1">Passengers</label>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={passengers}
                      onChange={(e) => setPassengers(Number(e.target.value))}
                      className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3 py-2.5 font-semibold"
                    />
                  </div>
                </div>
              )}

              {type === 'hotel' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-[#2D2D2D] mb-1">Destination Location</label>
                    <select
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3 py-2.5 font-semibold"
                    >
                      <option value="Skardu">Skardu Valley</option>
                      <option value="Shangrila Kachura">Shangrila / Lower Kachura</option>
                      <option value="Hunza">Hunza Karimabad</option>
                      <option value="Shigar">Shigar Fort Area</option>
                      <option value="Khaplu">Khaplu Palace Area</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-[#2D2D2D] mb-1">Hotel Category</label>
                    <select
                      value={hotelCategory}
                      onChange={(e) => setHotelCategory(e.target.value)}
                      className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3 py-2.5 font-semibold"
                    >
                      <option value="4 Star Luxury Resort">4-Star Luxury Resort</option>
                      <option value="3 Star Deluxe Hotel">3-Star Deluxe Hotel</option>
                      <option value="Standard Family Hotel">Standard Family Hotel</option>
                      <option value="Budget Guest House">Budget Guest House</option>
                    </select>
                  </div>
                </div>
              )}

              {type === 'transport' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-[#2D2D2D] mb-1">Preferred Vehicle</label>
                    <select
                      value={vehicleType}
                      onChange={(e) => setVehicleType(e.target.value)}
                      className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3 py-2.5 font-semibold"
                    >
                      <option value="Toyota Prado 4x4">Toyota Prado 4x4 Jeep</option>
                      <option value="Toyota Hiace Grand Cabin">Toyota Hiace Grand Cabin (12 Seater)</option>
                      <option value="Coaster Saloon">Coaster Saloon Bus (22 Seater)</option>
                      <option value="Land Cruiser V8">Toyota Land Cruiser V8</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-[#2D2D2D] mb-1">Pickup City / Spot</label>
                    <input
                      type="text"
                      placeholder="e.g. Skardu Airport or Islamabad"
                      value={departureCity}
                      onChange={(e) => setDepartureCity(e.target.value)}
                      className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3 py-2.5 font-semibold"
                    />
                  </div>
                </div>
              )}

              {type === 'custom-trip' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-bold text-[#2D2D2D] mb-1">Duration</label>
                    <input
                      type="text"
                      placeholder="e.g. 7 Days / 6 Nights"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3 py-2.5 font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-[#2D2D2D] mb-1">Total Travelers</label>
                    <input
                      type="number"
                      min="1"
                      max="50"
                      value={passengers}
                      onChange={(e) => setPassengers(Number(e.target.value))}
                      className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3 py-2.5 font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-[#2D2D2D] mb-1">Budget Preference</label>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3 py-2.5 font-semibold"
                    >
                      <option value="Standard">Standard Comfort</option>
                      <option value="Deluxe">Deluxe 3-Star</option>
                      <option value="Luxury">VIP 4-Star / Heritage</option>
                      <option value="Economical">Economical / Backpacker</option>
                    </select>
                  </div>
                </div>
              )}

              <div>
                <label className="block font-bold text-[#2D2D2D] mb-1">Additional Notes & Requirements</label>
                <textarea
                  rows={3}
                  placeholder="Tell us about special requests, places you want to visit, or meal preferences..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl p-3 font-semibold focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg shadow-[#D97706]/20 transition-all flex items-center justify-center gap-2"
              >
                {submitting ? 'Sending Request...' : 'Submit Request to Gamba Skardu Desk'} <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>

      <WhatsAppButton />
    </div>
  );
};
