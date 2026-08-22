import React, { useState, useEffect } from 'react';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/UI/Breadcrumbs';
import { DetailSkeleton } from '../components/UI/LoadingSkeleton';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { useToast } from '../components/UI/Toast';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/api';
import { Tour, Booking } from '../types';
import { formatPKR, buildWhatsAppUrl } from '../utils/formatters';
import {
  Clock,
  MapPin,
  Calendar,
  Users,
  CheckCircle2,
  XCircle,
  Building,
  Car,
  AlertCircle,
  HelpCircle,
  Check,
  Send,
  MessageSquare,
  Star,
  ShieldCheck,
  ChevronDown
} from 'lucide-react';

interface TourDetailPageProps {
  slug: string;
}

export const TourDetailPage: React.FC<TourDetailPageProps> = ({ slug }) => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [tour, setTour] = useState<Tour | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState<string>('');

  // Booking Form State
  const [customerName, setCustomerName] = useState(user?.name || '');
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [customerPhone, setCustomerPhone] = useState(user?.phone || '');
  const [pickupLocation, setPickupLocation] = useState('Skardu Airport');
  const [travelDate, setTravelDate] = useState('');
  const [adults, setAdults] = useState(2);
  const [childrenCount, setChildrenCount] = useState(0);
  const [specialRequirements, setSpecialRequirements] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState<Booking | null>(null);

  // Accordion for itinerary
  const [openDay, setOpenDay] = useState<number | null>(1);

  useEffect(() => {
    apiService
      .getTourBySlug(slug)
      .then((data) => {
        setTour(data);
        setActiveImage(data.coverImage);
      })
      .catch((err) => {
        console.error('Failed to load tour details', err);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <DetailSkeleton />;

  if (!tour) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold font-serif">Tour Package Not Found</h2>
        <p className="text-sm text-slate-600">The requested tour package does not exist or was removed.</p>
        <a href="/tours" className="inline-block px-6 py-2.5 bg-emerald-600 text-white rounded-xl font-bold text-xs">
          Browse All Tours
        </a>
      </div>
    );
  }

  const totalTravelers = adults + childrenCount;
  const calculatedTotal = tour.price * totalTravelers;

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !travelDate) {
      showToast('error', 'Validation Error', 'Please complete required fields (Name, Phone, Travel Date).');
      return;
    }

    setSubmitting(true);
    try {
      const res = await apiService.createBooking({
        customerName,
        customerEmail,
        customerPhone,
        pickupLocation,
        tourId: tour.id,
        tourTitle: tour.title,
        destination: tour.destination,
        travelDate,
        adults,
        children: childrenCount,
        basePricePerPerson: tour.price,
        specialRequirements,
        userId: user?.id
      });

      setBookingSuccess(res.booking);
      showToast('success', 'Booking Request Received', `Reference: ${res.booking.reference}`);
    } catch (err: any) {
      showToast('error', 'Booking Failed', err.message || 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappMessage = `Hello V Travels, I am interested in the [${tour.title}] package (${tour.duration}) for ${totalTravelers} travelers starting on ${travelDate || 'desired date'}.`;

  return (
    <div className="bg-[#FDFCF9] min-h-screen pb-20">
      <SEO
        title={`${tour.title} - ${tour.destination}`}
        description={tour.shortDescription}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'TouristTrip',
          name: tour.title,
          description: tour.shortDescription,
          touristType: tour.tourType,
          offers: {
            '@type': 'Offer',
            price: tour.price,
            priceCurrency: 'PKR',
            availability: 'https://schema.org/InStock'
          }
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Breadcrumbs
          items={[
            { label: 'Tours', href: '/tours' },
            { label: tour.title }
          ]}
        />

        {/* Hero Gallery & Header */}
        <div id="tour-gallery-card" className="bg-white rounded-3xl overflow-hidden border border-[#E5D9C3] shadow-xs p-6 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Active Image */}
            <div className="lg:col-span-2 space-y-3">
              <div className="relative h-[380px] sm:h-[460px] rounded-2xl overflow-hidden bg-[#F2EDE4]">
                <img
                  src={activeImage}
                  alt={tour.title}
                  className="w-full h-full object-cover transition-all duration-300"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-[#2A342B]/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full flex items-center">
                    <MapPin className="w-3.5 h-3.5 mr-1 text-[#D97706]" />
                    {tour.destination}
                  </span>
                  <span className="bg-[#D97706] backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full">
                    {tour.tourType}
                  </span>
                </div>
              </div>

              {/* Gallery Thumbnails */}
              <div className="flex gap-3 overflow-x-auto pb-2">
                {[tour.coverImage, ...tour.galleryImages].map((imgUrl, i) => (
                  <button
                    key={i}
                    id={`gallery-thumb-${i}`}
                    onClick={() => setActiveImage(imgUrl)}
                    className={`w-20 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                      activeImage === imgUrl ? 'border-[#D97706] scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} alt={`Thumbnail ${i}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Header Summary Card */}
            <div className="flex flex-col justify-between space-y-6 bg-[#F2EDE4]/50 p-6 rounded-2xl border border-[#E5D9C3]">
              <div className="space-y-4">
                <h1 className="text-2xl sm:text-3xl font-black font-serif text-[#3D4A3E] leading-tight">
                  {tour.title}
                </h1>

                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#8D867C]">
                  <span className="flex items-center text-[#3D4A3E]">
                    <Clock className="w-4 h-4 mr-1 text-[#D97706]" /> {tour.duration}
                  </span>
                  <span className="flex items-center text-[#D97706] font-bold">
                    <Star className="w-4 h-4 mr-1 fill-[#D97706]" /> 5.0 (Verified Tour)
                  </span>
                </div>

                <p className="text-xs text-[#8D867C] leading-relaxed">{tour.shortDescription}</p>

                <div className="p-4 bg-white rounded-xl border border-[#E5D9C3]">
                  <span className="text-[10px] uppercase font-bold text-[#8D867C] block tracking-wider">
                    Package Price
                  </span>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="text-3xl font-black font-serif text-[#3D4A3E]">
                      {formatPKR(tour.price)}
                    </span>
                    <span className="text-xs font-bold text-[#8D867C]">/ person</span>
                  </div>
                  <p className="text-[11px] text-[#3D4A3E] font-medium mt-1">
                    ✓ Includes private 4x4 Prado, hotels & local guide
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <a
                  id="scroll-to-booking-btn"
                  href="#booking-form-section"
                  className="w-full py-3.5 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl text-xs text-center block shadow-md shadow-[#D97706]/20 transition-all uppercase tracking-wider"
                >
                  Request Booking Now
                </a>
                <a
                  id="whatsapp-booking-btn"
                  href={buildWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-white hover:bg-[#F2EDE4] text-[#3D4A3E] border border-[#E5D9C3] font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all uppercase tracking-wider"
                >
                  <MessageSquare className="w-4 h-4 text-[#D97706]" /> Book via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Main Details & Booking Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Overview, Itinerary, Inclusions */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <div id="tour-overview-box" className="bg-white rounded-3xl p-6 border border-[#E5D9C3] shadow-xs space-y-4">
              <h2 className="text-xl font-bold font-serif text-[#3D4A3E]">Tour Overview</h2>
              <p className="text-xs sm:text-sm text-[#2D2D2D]/80 leading-relaxed whitespace-pre-line">
                {tour.description}
              </p>
            </div>

            {/* Day by Day Itinerary */}
            <div id="tour-itinerary-box" className="bg-white rounded-3xl p-6 border border-[#E5D9C3] shadow-xs space-y-4">
              <h2 className="text-xl font-bold font-serif text-[#3D4A3E]">Detailed Day-by-Day Itinerary</h2>
              <div className="space-y-3">
                {tour.itinerary?.map((day) => (
                  <div
                    key={day.day}
                    className="border border-[#E5D9C3] rounded-2xl overflow-hidden transition-all"
                  >
                    <button
                      id={`day-toggle-btn-${day.day}`}
                      onClick={() => setOpenDay(openDay === day.day ? null : day.day)}
                      className="w-full p-4 text-left font-bold text-xs sm:text-sm text-[#3D4A3E] bg-[#F2EDE4]/60 hover:bg-[#F2EDE4] flex items-center justify-between gap-4"
                    >
                      <span className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-lg bg-[#3D4A3E] text-white flex items-center justify-center text-xs font-extrabold shrink-0">
                          D{day.day}
                        </span>
                        {day.title}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#8D867C] transition-transform ${
                          openDay === day.day ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {openDay === day.day && (
                      <div className="p-4 bg-white text-xs text-[#8D867C] space-y-2 border-t border-[#E5D9C3] leading-relaxed">
                        <p className="text-[#2D2D2D]">{day.description}</p>
                        <div className="flex flex-wrap gap-4 pt-2 text-[11px] font-semibold text-[#8D867C]">
                          {day.meals && <span>🍽️ Meals: {day.meals}</span>}
                          {day.overnight && <span>🏨 Stay: {day.overnight}</span>}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#F2EDE4]/70 border border-[#E5D9C3] p-6 rounded-3xl space-y-3">
                <h3 className="text-sm font-bold text-[#3D4A3E] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D97706]" /> What's Included
                </h3>
                <ul className="space-y-2 text-xs text-[#2D2D2D] font-medium">
                  {tour.included?.map((inc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-rose-50/60 border border-rose-200 p-6 rounded-3xl space-y-3">
                <h3 className="text-sm font-bold text-rose-900 flex items-center gap-2">
                  <XCircle className="w-4 h-4 text-rose-600" /> What's Excluded
                </h3>
                <ul className="space-y-2 text-xs text-rose-950 font-medium">
                  {tour.excluded?.map((exc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-rose-500 font-bold shrink-0">•</span>
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Accommodation & Transport */}
            <div className="bg-white rounded-3xl p-6 border border-[#E5D9C3] shadow-xs space-y-4">
              <h3 className="text-lg font-bold font-serif text-[#3D4A3E]">Hotel & Transportation Logistics</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#F2EDE4]/60 border border-[#E5D9C3] space-y-1">
                  <span className="text-xs font-bold text-[#3D4A3E] flex items-center gap-1.5">
                    <Building className="w-4 h-4 text-[#D97706]" /> Accommodation Info
                  </span>
                  <p className="text-xs text-[#8D867C]">{tour.accommodationInfo}</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#F2EDE4]/60 border border-[#E5D9C3] space-y-1">
                  <span className="text-xs font-bold text-[#3D4A3E] flex items-center gap-1.5">
                    <Car className="w-4 h-4 text-[#D97706]" /> Transport Vehicle
                  </span>
                  <p className="text-xs text-[#8D867C]">{tour.transportInfo}</p>
                </div>
              </div>
            </div>

            {/* Important Notes & Cancellation */}
            <div className="bg-white rounded-3xl p-6 border border-[#E5D9C3] shadow-xs space-y-3 text-xs text-[#8D867C]">
              <h3 className="text-base font-bold text-[#3D4A3E] flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-[#D97706]" /> Important Guidelines & Cancellation Policy
              </h3>
              <p><strong className="text-[#2D2D2D]">Note:</strong> {tour.importantInfo}</p>
              <p><strong className="text-[#2D2D2D]">Cancellation:</strong> {tour.cancellationPolicy}</p>
            </div>
          </div>

          {/* Right Column: Booking Form Section */}
          <div id="booking-form-section" className="space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-[#E5D9C3] shadow-xl sticky top-24 space-y-5">
              <div className="space-y-1 border-b border-[#E5D9C3] pb-4">
                <h3 className="text-lg font-bold font-serif text-[#3D4A3E]">Book This Tour</h3>
                <p className="text-xs text-[#8D867C]">Calculate total & send booking request to V Travels Skardu desk.</p>
              </div>

              {bookingSuccess ? (
                <div className="bg-[#F2EDE4] border border-[#E5D9C3] p-6 rounded-2xl space-y-4 text-center">
                  <div className="w-12 h-12 rounded-full bg-[#3D4A3E] text-white flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6 text-[#D97706]" />
                  </div>
                  <h4 className="text-lg font-bold text-[#3D4A3E] font-serif">Booking Request Submitted!</h4>
                  <div className="text-xs text-[#3D4A3E] space-y-1 bg-white p-4 rounded-xl border border-[#E5D9C3]">
                    <p className="font-semibold">Reference ID:</p>
                    <p className="text-base font-mono font-black text-[#D97706]">{bookingSuccess.reference}</p>
                    <p className="pt-2 text-[#8D867C]">Total Calculated: {formatPKR(bookingSuccess.totalAmount)}</p>
                  </div>
                  <p className="text-xs text-[#8D867C]">
                    Our team in Gamba Skardu will contact you shortly on {bookingSuccess.customerPhone} to finalize your travel dates and vehicle assignment.
                  </p>
                  <a
                    id="whatsapp-confirm-booking-btn"
                    href={buildWhatsAppUrl(
                      `Hello V Travels, I submitted booking request ref: ${bookingSuccess.reference} for ${tour.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full py-3 bg-[#D97706] hover:bg-[#B45309] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md"
                  >
                    Confirm via WhatsApp
                  </a>
                </div>
              ) : (
                <form id="tour-booking-form" onSubmit={handleBookingSubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-[#2D2D2D] mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ali Raza"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3.5 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-[#2D2D2D] mb-1">Phone / WhatsApp *</label>
                      <input
                        type="text"
                        required
                        placeholder="+92 300 1234567"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#2D2D2D] mb-1">Email Address</label>
                      <input
                        type="email"
                        placeholder="you@gmail.com"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-[#2D2D2D] mb-1">Travel Date *</label>
                      <input
                        type="date"
                        required
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                        className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#2D2D2D] mb-1">Pickup Location</label>
                      <select
                        value={pickupLocation}
                        onChange={(e) => setPickupLocation(e.target.value)}
                        className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-2 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                      >
                        <option value="Skardu Airport">Skardu Airport (KDU)</option>
                        <option value="Gilgit Airport">Gilgit Airport</option>
                        <option value="Skardu Hotel">Skardu Hotel</option>
                        <option value="Gamba Bazar Skardu">Gamba Bazar Skardu</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-[#2D2D2D] mb-1">Adults (12+ yrs)</label>
                      <input
                        type="number"
                        min="1"
                        max="30"
                        value={adults}
                        onChange={(e) => setAdults(Number(e.target.value))}
                        className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#2D2D2D] mb-1">Children (3-11 yrs)</label>
                      <input
                        type="number"
                        min="0"
                        max="20"
                        value={childrenCount}
                        onChange={(e) => setChildrenCount(Number(e.target.value))}
                        className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-[#2D2D2D] mb-1">Special Requirements</label>
                    <textarea
                      rows={2}
                      placeholder="e.g., Honeymoon bed decoration, vegetarian food..."
                      value={specialRequirements}
                      onChange={(e) => setSpecialRequirements(e.target.value)}
                      className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl p-3 font-semibold focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                    />
                  </div>

                  {/* Price Calculation Summary */}
                  <div className="p-4 bg-[#2A342B] text-white rounded-2xl space-y-2">
                    <div className="flex justify-between text-[11px] text-[#E5D9C3]">
                      <span>Rate per traveler:</span>
                      <span>{formatPKR(tour.price)}</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-[#E5D9C3]">
                      <span>Total Travelers ({totalTravelers}):</span>
                      <span>{totalTravelers} Person(s)</span>
                    </div>
                    <div className="pt-2 border-t border-[#3D4A3E] flex justify-between items-baseline">
                      <span className="font-bold text-[#E5D9C3] text-xs">Total Amount:</span>
                      <span className="text-xl font-black font-serif text-[#D97706]">
                        {formatPKR(calculatedTotal)}
                      </span>
                    </div>
                  </div>

                  <button
                    id="submit-tour-booking-btn"
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg shadow-[#D97706]/30 transition-all flex items-center justify-center gap-2"
                  >
                    {submitting ? 'Submitting Request...' : 'Submit Booking Request'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <WhatsAppButton message={whatsappMessage} />
    </div>
  );
};
