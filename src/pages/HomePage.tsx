import React, { useState, useEffect } from 'react';
import { SEO } from '../components/SEO';
import { BookingSearchTabs } from '../components/Search/BookingSearchTabs';
import { PartnerAirlinesBanner } from '../components/Common/PartnerAirlinesBanner';
import { PopularRoutesWidget } from '../components/Common/PopularRoutesWidget';
import { SupportBanner247 } from '../components/Common/SupportBanner247';
import { AppDownloadBanner } from '../components/Common/AppDownloadBanner';
import { TourCard } from '../components/Tours/TourCard';
import { DestinationCard } from '../components/Destinations/DestinationCard';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { apiService } from '../services/api';
import { Tour, Destination, Review } from '../types';
import { useSettings } from '../context/SettingsContext';
import {
  Compass,
  MapPin,
  Plane,
  Building,
  Car,
  Sparkles,
  ShieldCheck,
  Star,
  PhoneCall,
  ArrowRight,
  HelpCircle,
  Users,
  CheckCircle2,
  ChevronDown
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { settings } = useSettings();
  const [tours, setTours] = useState<Tour[]>([]);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      apiService.getTours({ status: 'published' }),
      apiService.getDestinations(),
      apiService.getReviews()
    ])
      .then(([toursData, destData, revData]) => {
        setTours(toursData);
        setDestinations(destData);
        setReviews(revData);
      })
      .catch((err) => console.error('Failed to load homepage data', err))
      .finally(() => setLoading(false));
  }, []);

  const featuredTours = tours.filter((t) => t.isFeatured).slice(0, 6);
  const featuredDestinations = destinations.filter((d) => d.featured).slice(0, 4);

  return (
    <div>
      <SEO
        title="Official Travel Agency in Skardu & Gilgit-Baltistan"
        description="Book customized Skardu tour packages, 4x4 Prado jeeps, hotel assistance, and airline tickets with local travel agency V Travels in Gamba, Skardu."
      />

      {/* HERO SECTION */}
      <section className="relative bg-[#2A342B] text-white min-h-[88vh] flex items-center justify-center overflow-hidden">
        {/* Hero Background Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=2000&q=85"
            alt="Gilgit-Baltistan Mountains Skardu"
            className="w-full h-full object-cover object-center scale-105 opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2A342B] via-[#2A342B]/70 to-[#2A342B]/40" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-12 pb-24 space-y-6">
          <div className="inline-flex items-center space-x-2 bg-[#3D4A3E]/90 backdrop-blur-md border border-[#E5D9C3]/30 text-[#FDFCF9] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider animate-in fade-in zoom-in-90 duration-300">
            <Compass className="w-4 h-4 text-[#D97706]" />
            <span>Based in Gamba Bazar, Skardu</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black font-serif text-[#FDFCF9] tracking-tight leading-tight max-w-4xl mx-auto drop-shadow-md">
            {settings.heroHeadline || 'Explore the Beauty of Gilgit-Baltistan with V Travels'}
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-[#E5D9C3] max-w-2xl mx-auto leading-relaxed font-light">
            {settings.heroSubheadline ||
              'Discover Skardu, Hunza, Deosai, Fairy Meadows and the breathtaking landscapes of northern Pakistan with local travel experts.'}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdUFPouNoiypBo8sTesugBspe_KnePnmUC6ph6JkoZ7r-WQYQ/viewform?pli=1"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl shadow-xl shadow-[#D97706]/20 hover:scale-105 transition-all text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" /> Book Now <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/tours"
              className="w-full sm:w-auto px-8 py-4 bg-[#3D4A3E]/80 hover:bg-[#3D4A3E] text-[#FDFCF9] border border-[#E5D9C3]/40 backdrop-blur-md font-bold rounded-xl transition-all text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              Explore Packages
            </a>
          </div>

          {/* Key Trust Highlights */}
          <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-[#E5D9C3] text-xs font-semibold max-w-3xl mx-auto border-t border-[#3D4A3E]">
            <div className="flex items-center justify-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#D97706] shrink-0" /> Local Skardu Guides
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#D97706] shrink-0" /> 4x4 Prado Jeeps
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#D97706] shrink-0" /> Hotel Reservations
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#D97706] shrink-0" /> Airline Ticketing
            </div>
          </div>
        </div>
      </section>

      {/* UNIFIED MULTI-SERVICE SEARCH & BOOKING ENGINE */}
      <section className="px-4 -mt-10 sm:-mt-14 relative z-20 max-w-5xl mx-auto">
        <BookingSearchTabs />
      </section>

      {/* 24/7 SUPPORT & CONTACT BANNER */}
      <SupportBanner247 />

      {/* PARTNER AIRLINES & BUS OPERATORS */}
      <PartnerAirlinesBanner />

      {/* POPULAR DIRECT ROUTES EXPLORER */}
      <PopularRoutesWidget />

      {/* FEATURED SERVICES */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
          <span className="text-xs font-extrabold uppercase text-[#D97706] tracking-wider">
            Our Core Offerings
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#3D4A3E]">
            Complete Travel Services in Gilgit-Baltistan
          </h2>
          <p className="text-xs sm:text-sm text-[#8D867C]">
            From luxury 4x4 mountain vehicles to flight bookings and hotel arrangements, we handle your entire itinerary with native Skardu expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-[#E5D9C3] shadow-xs hover:shadow-md transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-xl bg-[#F2EDE4] text-[#3D4A3E] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Compass className="w-6 h-6 text-[#D97706]" />
            </div>
            <h3 className="text-lg font-bold font-serif text-[#2D2D2D]">Tour Packages</h3>
            <p className="text-xs text-[#8D867C] leading-relaxed">
              Curated group, honeymoon, family, and custom private itineraries across Skardu, Hunza, Deosai, and Fairy Meadows.
            </p>
            <a
              href="/tours"
              className="inline-flex items-center text-xs font-bold text-[#D97706] uppercase tracking-wider hover:underline"
            >
              Browse Packages <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </a>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E5D9C3] shadow-xs hover:shadow-md transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-xl bg-[#F2EDE4] text-[#3D4A3E] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Plane className="w-6 h-6 text-[#3D4A3E]" />
            </div>
            <h3 className="text-lg font-bold font-serif text-[#2D2D2D]">Airline Tickets</h3>
            <p className="text-xs text-[#8D867C] leading-relaxed">
              Direct assistance requesting domestic flight tickets from Islamabad, Lahore, and Karachi to Skardu & Gilgit Airports.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSdUFPouNoiypBo8sTesugBspe_KnePnmUC6ph6JkoZ7r-WQYQ/viewform?pli=1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs font-bold text-[#D97706] uppercase tracking-wider hover:underline"
              >
                Book Now (Form) <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </a>
              <span className="text-[#8D867C]">•</span>
              <a
                href="/airline-tickets"
                className="inline-flex items-center text-xs font-semibold text-[#3D4A3E] hover:underline"
              >
                Live Schedules
              </a>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E5D9C3] shadow-xs hover:shadow-md transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-xl bg-[#F2EDE4] text-[#3D4A3E] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Building className="w-6 h-6 text-[#3D4A3E]" />
            </div>
            <h3 className="text-lg font-bold font-serif text-[#2D2D2D]">Hotel Assistance</h3>
            <p className="text-xs text-[#8D867C] leading-relaxed">
              Reserving top 3-star, 4-star, and luxury heritage resorts across Shangrila, Karimabad, Shigar, and Khaplu.
            </p>
            <a
              href="/hotels"
              className="inline-flex items-center text-xs font-bold text-[#D97706] uppercase tracking-wider hover:underline"
            >
              Book Hotels <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </a>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E5D9C3] shadow-xs hover:shadow-md transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-xl bg-[#F2EDE4] text-[#3D4A3E] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Car className="w-6 h-6 text-[#D97706]" />
            </div>
            <h3 className="text-lg font-bold font-serif text-[#2D2D2D]">Transport & 4x4 Prado</h3>
            <p className="text-xs text-[#8D867C] leading-relaxed">
              Private Toyota Prado 4x4s, Hiace Grand Cabins, and Coaster saloons equipped for Karakoram Highway and Deosai roads.
            </p>
            <a
              href="/transport"
              className="inline-flex items-center text-xs font-bold text-[#D97706] uppercase tracking-wider hover:underline"
            >
              Rent Vehicle <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </a>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E5D9C3] shadow-xs hover:shadow-md transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-xl bg-[#F2EDE4] text-[#3D4A3E] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Users className="w-6 h-6 text-[#3D4A3E]" />
            </div>
            <h3 className="text-lg font-bold font-serif text-[#2D2D2D]">Local Tour Guides</h3>
            <p className="text-xs text-[#8D867C] leading-relaxed">
              Experienced native Balti & Gilgiti guides providing cultural history, trekking support, and local language assistance.
            </p>
            <a
              href="/about"
              className="inline-flex items-center text-xs font-bold text-[#D97706] uppercase tracking-wider hover:underline"
            >
              Learn More <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </a>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E5D9C3] shadow-xs hover:shadow-md transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-xl bg-[#F2EDE4] text-[#3D4A3E] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Sparkles className="w-6 h-6 text-[#D97706]" />
            </div>
            <h3 className="text-lg font-bold font-serif text-[#2D2D2D]">Custom Trip Builder</h3>
            <p className="text-xs text-[#8D867C] leading-relaxed">
              Build your customized trip according to your budget, group size, preference, and desired travel dates.
            </p>
            <a
              href="/custom-trip"
              className="inline-flex items-center text-xs font-bold text-[#D97706] uppercase tracking-wider hover:underline"
            >
              Plan Custom Trip <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </a>
          </div>
        </div>
      </section>

      {/* FEATURED TOURS */}
      <section className="py-16 bg-[#F2EDE4] border-y border-[#E5D9C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
            <div>
              <span className="text-xs font-extrabold uppercase text-[#D97706] tracking-wider">
                Popular Packages
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#3D4A3E] mt-1">
                Featured Tour Packages
              </h2>
            </div>
            <a
              href="/tours"
              className="mt-4 md:mt-0 text-xs font-bold uppercase tracking-wider text-[#D97706] hover:underline flex items-center gap-1"
            >
              View All Packages <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        </div>
      </section>

      {/* DESTINATIONS SHOWCASE */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <span className="text-xs font-extrabold uppercase text-[#D97706] tracking-wider">
              Explore Northern Pakistan
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#3D4A3E] mt-1">
              Top Destinations in Gilgit-Baltistan
            </h2>
          </div>
          <a
            href="/destinations"
            className="mt-4 md:mt-0 text-xs font-bold uppercase tracking-wider text-[#D97706] hover:underline flex items-center gap-1"
          >
            All Destinations <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredDestinations.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      </section>

      {/* WHY CHOOSE V TRAVELS */}
      <section className="py-20 bg-[#2A342B] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-xs font-bold text-[#D97706] uppercase tracking-widest bg-[#3D4A3E] border border-[#E5D9C3]/20 px-3.5 py-1 rounded-full">
                Native Local Expertise
              </span>
              <h2 className="text-2xl sm:text-4xl font-black font-serif text-[#FDFCF9] leading-tight">
                Why Travel With V Travels Skardu?
              </h2>
              <p className="text-xs sm:text-sm text-[#E5D9C3] leading-relaxed font-light">
                Headquartered in Main Bazar Gamba Skardu, V Travels brings deep native knowledge of mountain terrain, weather patterns, local passes, and Balti hospitality to ensure your Northern journey is smooth and memorable.
              </p>

              <div className="space-y-3 pt-2">
                {settings.whyTravelWithUs?.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#D97706]/20 text-[#D97706] flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                    <p className="text-xs text-[#E5D9C3] leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                  className="px-6 py-3.5 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-[#D97706]/20"
                >
                  <PhoneCall className="w-4 h-4" /> Call Gamba Office: {settings.phone}
                </a>
              </div>
            </div>

            {/* Visual Box */}
            <div className="relative rounded-3xl overflow-hidden border border-[#3D4A3E] shadow-2xl h-[420px]">
              <img
                src="https://images.unsplash.com/photo-1589553416260-f586c8f1514f?auto=format&fit=crop&w=1200&q=80"
                alt="Passu Cones Hunza V Travels"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2A342B] via-[#2A342B]/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-[#2A342B]/90 backdrop-blur-md rounded-2xl border border-[#3D4A3E]">
                <p className="text-xs text-[#D97706] font-bold uppercase tracking-wider">Gamba Skardu Desk</p>
                <h4 className="text-base font-bold text-[#FDFCF9] mt-0.5 font-serif">
                  Main Bazar Gamba, 1st Floor HBL Bank, Skardu
                </h4>
                <p className="text-xs text-[#E5D9C3] mt-1">
                  Visit our office directly when arriving in Skardu or contact our 24/7 mountain support line.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS & TESTIMONIALS */}
      {reviews.length > 0 && (
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto space-y-2 mb-12">
            <span className="text-xs font-extrabold uppercase text-[#D97706] tracking-wider">
              Traveler Feedback
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#3D4A3E]">
              Verified Reviews from Our Travelers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white p-6 rounded-2xl border border-[#E5D9C3] shadow-xs space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-[#8D867C]">{rev.date}</span>
                </div>
                <p className="text-xs text-[#2D2D2D] italic leading-relaxed">"{rev.reviewText}"</p>
                <div className="pt-2 border-t border-[#E5D9C3] flex justify-between items-center text-xs">
                  <div>
                    <p className="font-bold text-[#3D4A3E]">{rev.customerName}</p>
                    {rev.location && <p className="text-[11px] text-[#8D867C]">{rev.location}</p>}
                  </div>
                  {rev.tourName && (
                    <span className="text-[10px] bg-[#F2EDE4] text-[#3D4A3E] font-bold px-2.5 py-1 rounded-md">
                      {rev.tourName}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FAQ ACCORDION */}
      <section className="py-16 bg-[#F2EDE4] border-t border-[#E5D9C3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-10">
            <span className="text-xs font-extrabold uppercase text-[#D97706] tracking-wider">
              Got Questions?
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#3D4A3E]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {[
              {
                q: 'How do I submit a tour booking request with V Travels?',
                a: 'Browse our tour packages or custom trip page. Click "Book Now" or "Request Booking", fill in your date and traveler numbers. You can also directly chat with our Skardu office on WhatsApp (+92 348 4511415).'
              },
              {
                q: 'What is the best time of year to visit Skardu & Hunza?',
                a: 'The primary season is April through October. April brings cherry blossoms; June to August offers open mountain passes to Deosai; September and October showcase breathtaking golden autumn colors.'
              },
              {
                q: 'Do you provide airport pickup and private 4x4 Prado jeeps?',
                a: 'Yes, we provide airport pickup from Skardu Airport (KDU) and Gilgit Airport, as well as dedicated Toyota 4x4 Prado jeeps and Hiace Grand Cabins with expert mountain drivers.'
              },
              {
                q: 'Where is V Travels office located?',
                a: 'Our main office is situated at Main Bazar Gamba Skardu, First Floor HBL Bank Gamba, Skardu, Gilgit-Baltistan, Pakistan.'
              }
            ].map((faq, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#E5D9C3] overflow-hidden shadow-2xs"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full text-left p-5 flex justify-between items-center gap-4 text-[#2D2D2D] font-bold text-sm"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#D97706] shrink-0" />
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#8D867C] transition-transform ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 text-xs text-[#8D867C] border-t border-[#E5D9C3] pt-3 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MOBILE APP PROMOTION BANNER */}
      <AppDownloadBanner />

      {/* CALL TO ACTION BANNER */}
      <section className="py-16 bg-[#3D4A3E] text-white text-center px-4">
        <div className="max-w-4xl mx-auto space-y-5">
          <h2 className="text-2xl sm:text-4xl font-black font-serif text-[#FDFCF9]">
            Ready to Plan Your Dream Journey to Skardu & Gilgit-Baltistan?
          </h2>
          <p className="text-xs sm:text-sm text-[#E5D9C3] max-w-2xl mx-auto">
            Get in touch with V Travels Gamba Skardu team today for customized trip quotes, flight inquiries, or immediate 4x4 transport assistance.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <WhatsAppButton
              message="Hello V Travels, I would like to plan my tour package to Skardu and Gilgit-Baltistan."
              label="Chat on WhatsApp (+92 348 4511415)"
              variant="button"
              className="py-3.5 px-6 text-xs uppercase tracking-wider"
            />
            <a
              href="/custom-trip"
              className="px-6 py-3.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-lg"
            >
              Request Custom Itinerary
            </a>
          </div>
        </div>
      </section>

      <WhatsAppButton />
    </div>
  );
};
