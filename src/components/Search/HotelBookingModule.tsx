import React, { useState } from 'react';
import { HotelRequest } from '../../types';
import { apiService } from '../../services/api';
import { useToast } from '../UI/Toast';
import { useAuth } from '../../context/AuthContext';
import { formatPKR } from '../../utils/formatters';
import {
  Building,
  MapPin,
  Star,
  CheckCircle2,
  Calendar,
  Users,
  Coffee,
  Wifi,
  Tv,
  PhoneCall,
  Search,
  Filter,
  X,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

interface HotelItem {
  id: string;
  name: string;
  location: string;
  region: 'Skardu City' | 'Kachura Lake' | 'Shigar Valley' | 'Khaplu Valley' | 'Hunza Valley';
  category: 'Luxury Resort' | 'Heritage Palace' | 'Deluxe 4-Star' | 'Standard 3-Star' | 'Alpine Cottage';
  rating: number;
  reviewsCount: number;
  pricePerNight: number;
  coverImage: string;
  amenities: string[];
  description: string;
  roomTypes: string[];
}

const FEATURED_HOTELS: HotelItem[] = [
  {
    id: 'hotel-shangrila',
    name: 'Shangrila Resort Kachura',
    location: 'Lower Kachura Lake, Skardu',
    region: 'Kachura Lake',
    category: 'Luxury Resort',
    rating: 4.9,
    reviewsCount: 312,
    pricePerNight: 35000,
    coverImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
    amenities: ['Lake View Chalets', 'Central Heating', 'Restaurant', 'Boating Pier', 'Free Wi-Fi', 'Fruit Orchards'],
    description: 'Iconic world-famous resort situated right on the banks of emerald Lower Kachura Lake. Features pagoda-style cottages and private lake access.',
    roomTypes: ['Standard Lakeview Chalet', 'Executive Suite', 'Presidential Villa']
  },
  {
    id: 'hotel-shigar-serena',
    name: 'Serena Shigar Fort (Fong-Khar)',
    location: 'Shigar Valley, Baltistan',
    region: 'Shigar Valley',
    category: 'Heritage Palace',
    rating: 4.9,
    reviewsCount: 245,
    pricePerNight: 42000,
    coverImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    amenities: ['Historic 400-Yr Palace', 'Organic Balti Cuisine', 'Royal Gardens', 'Free Wi-Fi', 'Heating', 'Mountain Views'],
    description: 'A restored 17th-century Raja palace offering authentic royal Balti hospitality surrounded by tranquil streams and apricot trees.',
    roomTypes: ['Raja Garden Room', 'Executive Palace Room', 'Royal Suite']
  },
  {
    id: 'hotel-khaplu-palace',
    name: 'Serena Khaplu Palace (Yabgo Khar)',
    location: 'Khaplu, Ghanche District',
    region: 'Khaplu Valley',
    category: 'Heritage Palace',
    rating: 4.8,
    reviewsCount: 198,
    pricePerNight: 38000,
    coverImage: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
    amenities: ['Tibetan Heritage Architecture', 'Mountain Terraces', 'Fine Dining', 'Traditional Tea Garden', 'Free Wi-Fi'],
    description: '19th-century royal palace of the Yabgo Rajas in Khaplu. Offers heritage suites with handcrafted wooden balconies.',
    roomTypes: ['Heritage Deluxe Room', 'Royal Yabgo Suite']
  },
  {
    id: 'hotel-byarsa',
    name: 'Byarsa Hotel Skardu',
    location: 'New Ranga, Skardu City',
    region: 'Skardu City',
    category: 'Luxury Resort',
    rating: 4.8,
    reviewsCount: 167,
    pricePerNight: 28000,
    coverImage: 'https://images.unsplash.com/photo-1589553416260-f586c8f1514f?auto=format&fit=crop&w=800&q=80',
    amenities: ['360° Karakoram Views', 'Floor Heating', 'Fine Dining', 'Conference Facilities', 'High-Speed Internet'],
    description: 'Modern luxury boutique hotel nestled in Skardu with panoramic views of the Indus Valley and surrounding peaks.',
    roomTypes: ['Deluxe Mountain View', 'Executive Suite', 'Family Interconnected']
  },
  {
    id: 'hotel-pc-legacy',
    name: 'PC Legacy Nasirabad Hunza',
    location: 'Hunza Valley, Gilgit-Baltistan',
    region: 'Hunza Valley',
    category: 'Deluxe 4-Star',
    rating: 4.9,
    reviewsCount: 184,
    pricePerNight: 32000,
    coverImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    amenities: ['Rakaposhi View Terrace', 'Heated Rooms', 'Multi-Cuisine Dining', 'Free Wi-Fi', 'Spa Services'],
    description: 'Premier 4-star hotel offering breathtaking front-row views of Mount Rakaposhi and the Karakoram Highway.',
    roomTypes: ['Deluxe Valley View', 'Executive Rakaposhi Suite']
  },
  {
    id: 'hotel-one-skardu',
    name: 'Hotel One Skardu',
    location: 'Main Airport Road, Skardu',
    region: 'Skardu City',
    category: 'Standard 3-Star',
    rating: 4.6,
    reviewsCount: 220,
    pricePerNight: 16500,
    coverImage: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&w=800&q=80',
    amenities: ['Airport Shuttle', 'Complimentary Breakfast', 'Backup Generator', 'Free Wi-Fi', 'Room Service'],
    description: 'Reliable, comfortable family standard hotel conveniently located on Airport Road close to Skardu bazar.',
    roomTypes: ['Standard King Room', 'Twin Deluxe', 'Family Suite']
  }
];

export const HotelBookingModule: React.FC = () => {
  const { showToast } = useToast();
  const { user } = useAuth();

  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(50000);

  // Reservation Modal
  const [selectedHotel, setSelectedHotel] = useState<HotelItem | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [customerName, setCustomerName] = useState(user?.name || '');
  const [customerPhone, setCustomerPhone] = useState(user?.phone || '');
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [checkInDate, setCheckInDate] = useState(
    new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0]
  );
  const [checkOutDate, setCheckOutDate] = useState(
    new Date(Date.now() + 86400000 * 6).toISOString().split('T')[0]
  );
  const [guestsCount, setGuestsCount] = useState(2);
  const [roomsCount, setRoomsCount] = useState(1);
  const [selectedRoomType, setSelectedRoomType] = useState('');
  const [specialNotes, setSpecialNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedRequest, setConfirmedRequest] = useState<HotelRequest | null>(null);

  const filteredHotels = FEATURED_HOTELS.filter((hotel) => {
    if (selectedRegion !== 'All' && hotel.region !== selectedRegion) return false;
    if (selectedCategory !== 'All' && hotel.category !== selectedCategory) return false;
    if (hotel.pricePerNight > maxPrice) return false;
    return true;
  });

  const handleOpenReserve = (hotel: HotelItem) => {
    setSelectedHotel(hotel);
    setSelectedRoomType(hotel.roomTypes[0]);
    setModalOpen(true);
  };

  const handleReserveSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedHotel) return;
    if (!customerName || !customerPhone || !checkInDate || !checkOutDate) {
      showToast('error', 'Missing Information', 'Please complete your Name, Phone, and Dates.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        customerName,
        phone: customerPhone,
        email: customerEmail || 'guest@vtravels.com',
        destination: `${selectedHotel.name} (${selectedHotel.location})`,
        checkIn: checkInDate,
        checkOut: checkOutDate,
        guests: guestsCount,
        rooms: roomsCount,
        hotelPreference: selectedHotel.category,
        notes: `Selected Room: ${selectedRoomType}. ${specialNotes}`,
        userId: user?.id
      };

      const res = await apiService.createHotelRequest(payload);
      setConfirmedRequest(res.request);
      showToast('success', 'Hotel Reserved!', `Booking Reference: ${res.request.reference}`);
    } catch (err: any) {
      showToast('error', 'Reservation Failed', err.message || 'Unable to submit reservation.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* HEADER BANNER */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5D9C3] shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#D97706]">
            Native Skardu Hospitality & Verified Partner Rates
          </span>
          <h3 className="text-2xl font-bold font-serif text-[#3D4A3E]">
            Skardu, Shangrila, Shigar & Hunza Hotels & Luxury Resorts
          </h3>
          <p className="text-xs text-[#8D867C] max-w-xl mt-1">
            Direct reservation assistance with top mountain resorts. Zero hidden platform markups, guaranteed heating, and lake view room assignments.
          </p>
        </div>

        <a
          href={`https://wa.me/923484511415?text=${encodeURIComponent(
            'Hello V Travels Skardu, I need hotel booking assistance in Skardu / Hunza.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold rounded-xl text-xs flex items-center gap-2 whitespace-nowrap shadow-md self-start md:self-auto"
        >
          <PhoneCall className="w-4 h-4" /> WhatsApp Hotel Desk
        </a>
      </div>

      {/* FILTERS & HOTEL GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Filter Sidebar */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-[#E5D9C3] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#E5D9C3]">
            <h4 className="font-bold font-serif text-[#3D4A3E] text-base flex items-center gap-2">
              <Filter className="w-4 h-4 text-[#D97706]" /> Filter Locations
            </h4>
            <span className="text-[11px] font-bold text-[#D97706] bg-[#F2EDE4] px-2.5 py-0.5 rounded-full">
              {filteredHotels.length} Properties
            </span>
          </div>

          {/* Region Filter */}
          <div className="space-y-2">
            <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] block">
              Destination Valley
            </label>
            <div className="space-y-1.5 text-xs font-semibold">
              {['All', 'Skardu City', 'Kachura Lake', 'Shigar Valley', 'Khaplu Valley', 'Hunza Valley'].map((reg) => (
                <button
                  key={reg}
                  type="button"
                  onClick={() => setSelectedRegion(reg)}
                  className={`w-full p-2.5 rounded-xl border text-left text-[11px] font-bold transition-all ${
                    selectedRegion === reg
                      ? 'bg-[#3D4A3E] text-white border-[#3D4A3E]'
                      : 'bg-[#FDFCF9] border-[#E5D9C3] text-[#3D4A3E] hover:bg-[#F2EDE4]'
                  }`}
                >
                  {reg === 'All' ? 'All Gilgit-Baltistan' : reg}
                </button>
              ))}
            </div>
          </div>

          {/* Hotel Category */}
          <div className="space-y-2">
            <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#8D867C] block">
              Property Class
            </label>
            <div className="space-y-1.5 text-xs font-semibold">
              {['All', 'Luxury Resort', 'Heritage Palace', 'Deluxe 4-Star', 'Standard 3-Star'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full p-2.5 rounded-xl border text-left text-[11px] font-bold transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#3D4A3E] text-white border-[#3D4A3E]'
                      : 'bg-[#FDFCF9] border-[#E5D9C3] text-[#3D4A3E] hover:bg-[#F2EDE4]'
                  }`}
                >
                  {cat === 'All' ? 'All Star Ratings' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Max Price Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-extrabold uppercase tracking-wider text-[#8D867C] text-[11px]">Max / Night</span>
              <span className="font-bold text-[#D97706] font-mono">{formatPKR(maxPrice)}</span>
            </div>
            <input
              type="range"
              min="15000"
              max="50000"
              step="2000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#D97706]"
            />
          </div>

          <div className="bg-[#F2EDE4]/80 p-4 rounded-2xl border border-[#E5D9C3] space-y-2 text-xs">
            <div className="flex items-center gap-2 font-bold text-[#3D4A3E]">
              <ShieldCheck className="w-4 h-4 text-[#D97706]" />
              <span>Gamba Skardu On-Ground Check</span>
            </div>
            <p className="text-[#8D867C] text-[11px] leading-relaxed">
              Every partnered property is personally inspected by our Skardu management for cleanliness, hot water supply, and generator backup.
            </p>
          </div>
        </div>

        {/* Right Hotel Cards */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {filteredHotels.map((hotel) => (
            <div
              key={hotel.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#E5D9C3] shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
            >
              {/* Image & Badges */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={hotel.coverImage}
                  alt={hotel.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-[#3D4A3E]/90 backdrop-blur-md text-white text-[10px] uppercase font-bold px-3 py-1 rounded-full">
                  {hotel.category}
                </div>
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-[#3D4A3E] text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-xs">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span>{hotel.rating}</span>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1 text-[11px] text-[#8D867C]">
                    <MapPin className="w-3.5 h-3.5 text-[#D97706]" />
                    <span>{hotel.location}</span>
                  </div>
                  <h4 className="text-base font-bold font-serif text-[#2D2D2D] leading-snug">{hotel.name}</h4>
                  <p className="text-xs text-[#8D867C] line-clamp-2">{hotel.description}</p>
                </div>

                {/* Amenities pills */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {hotel.amenities.slice(0, 3).map((am, i) => (
                    <span key={i} className="text-[10px] bg-[#F2EDE4] text-[#3D4A3E] font-bold px-2 py-0.5 rounded-md">
                      {am}
                    </span>
                  ))}
                </div>

                {/* Footer Price and Reserve */}
                <div className="pt-4 border-t border-[#E5D9C3]/60 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#8D867C] uppercase font-bold block">Starting From</span>
                    <span className="text-base font-black font-serif text-[#D97706]">
                      {formatPKR(hotel.pricePerNight)}{' '}
                      <span className="text-xs font-normal text-[#8D867C]">/ night</span>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenReserve(hotel)}
                    className="px-4 py-2 bg-[#3D4A3E] hover:bg-[#D97706] text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all"
                  >
                    Reserve
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RESERVATION MODAL */}
      {modalOpen && selectedHotel && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 border border-[#E5D9C3] shadow-2xl relative space-y-6 my-8 animate-in fade-in zoom-in-95">
            <button
              type="button"
              onClick={() => {
                setModalOpen(false);
                setConfirmedRequest(null);
              }}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#F2EDE4] hover:bg-[#E5D9C3] flex items-center justify-center text-[#3D4A3E]"
            >
              <X className="w-4 h-4" />
            </button>

            {confirmedRequest ? (
              <div className="text-center space-y-4 py-4">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold font-serif text-[#3D4A3E]">Room Reservation Received!</h3>
                <p className="text-xs text-[#8D867C]">
                  Your reservation reference is{' '}
                  <strong className="text-[#D97706] font-mono text-sm">{confirmedRequest.reference}</strong>.
                </p>
                <div className="p-4 bg-[#F2EDE4] rounded-2xl text-xs text-left space-y-2">
                  <p>
                    <strong>Property:</strong> {confirmedRequest.destination}
                  </p>
                  <p>
                    <strong>Stay Dates:</strong> {confirmedRequest.checkIn} to {confirmedRequest.checkOut}
                  </p>
                  <p>
                    <strong>Guests:</strong> {confirmedRequest.guests} guest(s) in {confirmedRequest.rooms} room(s)
                  </p>
                </div>
                <div className="flex justify-center gap-3 pt-2">
                  <a
                    href={`https://wa.me/923484511415?text=${encodeURIComponent(
                      `Hello V Travels, I submitted room reservation ${confirmedRequest.reference} for ${confirmedRequest.destination}. Please confirm availability.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 bg-[#25D366] text-white font-bold rounded-xl text-xs flex items-center gap-2"
                  >
                    <PhoneCall className="w-4 h-4" /> Instant WhatsApp Confirmation
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleReserveSubmit} className="space-y-4 text-xs">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#D97706]">
                    Room Reservation Request
                  </span>
                  <h3 className="text-xl font-bold font-serif text-[#3D4A3E]">{selectedHotel.name}</h3>
                  <p className="text-xs text-[#8D867C]">{selectedHotel.location}</p>
                </div>

                {/* Dates */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Check-in Date *</label>
                    <input
                      type="date"
                      required
                      value={checkInDate}
                      onChange={(e) => setCheckInDate(e.target.value)}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Check-out Date *</label>
                    <input
                      type="date"
                      required
                      min={checkInDate}
                      value={checkOutDate}
                      onChange={(e) => setCheckOutDate(e.target.value)}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                    />
                  </div>
                </div>

                {/* Room Type */}
                <div>
                  <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Room Category</label>
                  <select
                    value={selectedRoomType}
                    onChange={(e) => setSelectedRoomType(e.target.value)}
                    className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                  >
                    {selectedHotel.roomTypes.map((r, i) => (
                      <option key={i} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Guests and Rooms */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Total Guests</label>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={guestsCount}
                      onChange={(e) => setGuestsCount(Number(e.target.value))}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Rooms Needed</label>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={roomsCount}
                      onChange={(e) => setRoomsCount(Number(e.target.value))}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                    />
                  </div>
                </div>

                {/* Guest Contact */}
                <div className="space-y-3 pt-2 border-t border-[#E5D9C3]">
                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Guest Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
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
                      <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Email Address</label>
                      <input
                        type="email"
                        placeholder="name@gmail.com"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Special Preferences</label>
                    <input
                      type="text"
                      placeholder="e.g. Extra mattress, lake view balcony, late check-in"
                      value={specialNotes}
                      onChange={(e) => setSpecialNotes(e.target.value)}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                    />
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-[#3D4A3E] text-white flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#E5D9C3] block">Rate Estimate</span>
                    <span className="text-base font-bold text-[#D97706]">
                      {formatPKR(selectedHotel.pricePerNight * roomsCount)} / night
                    </span>
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl uppercase tracking-wider text-xs shadow-lg transition-all"
                  >
                    {submitting ? 'Submitting...' : 'Confirm Reservation'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
