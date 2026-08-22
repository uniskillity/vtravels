import React, { useState } from 'react';
import { TransportRequest } from '../../types';
import { apiService } from '../../services/api';
import { useToast } from '../UI/Toast';
import { useAuth } from '../../context/AuthContext';
import { formatPKR } from '../../utils/formatters';
import {
  Car,
  Users,
  ShieldCheck,
  CheckCircle2,
  PhoneCall,
  Calendar,
  MapPin,
  Sparkles,
  Filter,
  X,
  Luggage,
  Compass
} from 'lucide-react';

interface FleetVehicle {
  id: string;
  name: string;
  category: '4x4 Luxury SUV' | '4x4 Mountain Jeep' | 'Executive Family Van' | 'Group Coaster';
  capacity: string;
  luggageCapacity: string;
  dailyRate: number;
  terrainAbility: string;
  coverImage: string;
  features: string[];
  recommendedFor: string;
}

const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: 'veh-prado-tx',
    name: 'Toyota Prado TX / TZ 4x4 (Sunroof)',
    category: '4x4 Luxury SUV',
    capacity: '5 - 6 Passengers',
    luggageCapacity: '4 Large Bags',
    dailyRate: 18000,
    terrainAbility: 'All Deosai, Basho, Upper Kachura & Shigar off-roads',
    coverImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
    features: ['Experienced Mountain Driver', 'Dual Zone Climate AC', 'High Ground Clearance', 'Rooftop Rack Option', 'Aux / Bluetooth'],
    recommendedFor: 'Families & Couples seeking premier comfort across rough mountain tracks.'
  },
  {
    id: 'veh-land-cruiser-v8',
    name: 'Toyota Land Cruiser V8 / ZX',
    category: '4x4 Luxury SUV',
    capacity: '6 - 7 Passengers',
    luggageCapacity: '5 Large Bags',
    dailyRate: 28000,
    terrainAbility: 'Extreme high-altitude Karakoram passes',
    coverImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    features: ['VIP Leather Interior', 'Active Air Suspension', 'Professional Native Chauffeur', 'High-Speed USB Ports'],
    recommendedFor: 'VIP delegations, honeymooners, and luxury expeditions.'
  },
  {
    id: 'veh-hiace-grand-cabin',
    name: 'Toyota Hiace Grand Cabin 2024',
    category: 'Executive Family Van',
    capacity: '10 - 13 Passengers',
    luggageCapacity: '8 Large Bags',
    dailyRate: 19500,
    terrainAbility: 'Expressway, Hunza, Skardu, Shigar, Khaplu valleys',
    coverImage: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
    features: ['High-Roof Spacious Interior', 'Individual Reclining Seats', 'Roof Carrier for Luggage', 'Rear AC Vents'],
    recommendedFor: 'Large families and tourist groups touring Gilgit-Baltistan paved highways.'
  },
  {
    id: 'veh-coaster-saloon',
    name: 'Toyota Coaster Saloon (22-Seater)',
    category: 'Group Coaster',
    capacity: '22 Passengers',
    luggageCapacity: 'Large Rear Cargo',
    dailyRate: 29000,
    terrainAbility: 'All major Gilgit-Baltistan highways and valley roads',
    coverImage: 'https://images.unsplash.com/photo-1589553416260-f586c8f1514f?auto=format&fit=crop&w=800&q=80',
    features: ['PA Sound System & Mic', 'Reclining Luxury Seats', 'Full AC / Heating', 'Professional Highway Driver'],
    recommendedFor: 'University trips, corporate retreats, and large group tours.'
  },
  {
    id: 'veh-jimny-mountain',
    name: 'Suzuki Jimny 4x4 Mountain Jeep',
    category: '4x4 Mountain Jeep',
    capacity: '3 - 4 Passengers',
    luggageCapacity: '2 Bags',
    dailyRate: 12500,
    terrainAbility: 'Steep narrow mountain passes and remote jeep tracks',
    coverImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    features: ['Compact Nimble 4x4', 'Tough Mountain Suspension', 'Local Mountain Driver', 'Fuel Efficient'],
    recommendedFor: 'Solo travelers, photographers, and rugged explorers.'
  }
];

export const TransportBookingModule: React.FC = () => {
  const { showToast } = useToast();
  const { user } = useAuth();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedVehicle, setSelectedVehicle] = useState<FleetVehicle | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Form State
  const [customerName, setCustomerName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [email, setEmail] = useState(user?.email || '');
  const [pickupLocation, setPickupLocation] = useState('Skardu Airport (KDU)');
  const [destinationRoute, setDestinationRoute] = useState('Skardu + Deosai + Shigar + Khaplu');
  const [startDate, setStartDate] = useState(
    new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0]
  );
  const [rentalDays, setRentalDays] = useState(4);
  const [withFuel, setWithFuel] = useState(true);
  const [specialNotes, setSpecialNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedRequest, setConfirmedRequest] = useState<TransportRequest | null>(null);

  const filteredFleet = FLEET_VEHICLES.filter((v) => {
    if (selectedCategory !== 'All' && v.category !== selectedCategory) return false;
    return true;
  });

  const handleOpenRental = (v: FleetVehicle) => {
    setSelectedVehicle(v);
    setModalOpen(true);
    setConfirmedRequest(null);
  };

  const handleRentalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVehicle) return;
    if (!customerName || !phone || !startDate) {
      showToast('error', 'Required Fields', 'Please complete your Name, WhatsApp Phone, and Start Date.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        customerName,
        phone,
        email: email || 'guest@vtravels.com',
        pickupLocation,
        dropLocation: destinationRoute,
        travelDate: startDate,
        passengers: 4,
        vehicleType: selectedVehicle.name,
        specialRequirements: `Duration: ${rentalDays} Days. Fuel Package: ${withFuel ? 'Included' : 'Self Fuel'}. Notes: ${specialNotes}`,
        userId: user?.id
      };

      const res = await apiService.createTransportRequest(payload);
      setConfirmedRequest(res.request);
      showToast('success', 'Vehicle Reserved!', `Booking Reference: ${res.request.reference}`);
    } catch (err: any) {
      showToast('error', 'Reservation Error', err.message || 'Unable to book transport.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* BANNER */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5D9C3] shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#D97706]">
            Official V Travels Mountain Fleet
          </span>
          <h3 className="text-2xl font-bold font-serif text-[#3D4A3E]">
            Private 4x4 Prado, Land Cruiser & Hiace Grand Cabin Rentals
          </h3>
          <p className="text-xs text-[#8D867C] max-w-xl mt-1">
            Airport transfers, Deosai safaris, and valley sightseeing with native mountain drivers born and based in Skardu.
          </p>
        </div>

        <a
          href={`https://wa.me/923484511415?text=${encodeURIComponent(
            'Hello V Travels Skardu, I want to rent a 4x4 Prado / Hiace in Skardu.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold rounded-xl text-xs flex items-center gap-2 whitespace-nowrap shadow-md self-start md:self-auto"
        >
          <PhoneCall className="w-4 h-4" /> WhatsApp Fleet Manager
        </a>
      </div>

      {/* FILTER BUTTONS */}
      <div className="flex flex-wrap gap-2">
        {['All', '4x4 Luxury SUV', '4x4 Mountain Jeep', 'Executive Family Van', 'Group Coaster'].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === cat
                ? 'bg-[#3D4A3E] text-white shadow-xs'
                : 'bg-white border border-[#E5D9C3] text-[#3D4A3E] hover:bg-[#F2EDE4]'
            }`}
          >
            {cat === 'All' ? 'All Mountain Fleet' : cat}
          </button>
        ))}
      </div>

      {/* VEHICLE CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFleet.map((vehicle) => (
          <div
            key={vehicle.id}
            className="bg-white rounded-3xl overflow-hidden border border-[#E5D9C3] shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={vehicle.coverImage}
                alt={vehicle.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 bg-[#3D4A3E]/90 backdrop-blur-md text-white text-[10px] uppercase font-bold px-3 py-1 rounded-full">
                {vehicle.category}
              </span>
            </div>

            <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-1.5">
                <h4 className="text-base font-bold font-serif text-[#2D2D2D]">{vehicle.name}</h4>
                <div className="flex items-center gap-3 text-xs text-[#8D867C]">
                  <span className="flex items-center gap-1 font-semibold">
                    <Users className="w-3.5 h-3.5 text-[#D97706]" /> {vehicle.capacity}
                  </span>
                  <span className="flex items-center gap-1 font-semibold">
                    <Luggage className="w-3.5 h-3.5 text-[#D97706]" /> {vehicle.luggageCapacity}
                  </span>
                </div>
                <p className="text-xs text-[#8D867C] pt-1">{vehicle.recommendedFor}</p>
              </div>

              {/* Features */}
              <div className="space-y-1 pt-2 border-t border-[#E5D9C3]/60 text-xs">
                {vehicle.features.slice(0, 3).map((f, i) => (
                  <div key={i} className="flex items-center gap-1.5 text-[#3D4A3E]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="text-[11px] font-semibold">{f}</span>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="pt-4 border-t border-[#E5D9C3]/60 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-[#8D867C] uppercase font-bold block">Daily Base Rate</span>
                  <span className="text-base font-black font-serif text-[#D97706]">
                    {formatPKR(vehicle.dailyRate)}{' '}
                    <span className="text-xs font-normal text-[#8D867C]">/ day</span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenRental(vehicle)}
                  className="px-4 py-2 bg-[#3D4A3E] hover:bg-[#D97706] text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all"
                >
                  Book 4x4
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* RENTAL RESERVATION MODAL */}
      {modalOpen && selectedVehicle && (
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
                <h3 className="text-2xl font-bold font-serif text-[#3D4A3E]">Vehicle Reserved!</h3>
                <p className="text-xs text-[#8D867C]">
                  Your reference is{' '}
                  <strong className="text-[#D97706] font-mono text-sm">{confirmedRequest.reference}</strong>.
                </p>
                <div className="p-4 bg-[#F2EDE4] rounded-2xl text-xs text-left space-y-1">
                  <p>
                    <strong>Vehicle:</strong> {confirmedRequest.vehicleType}
                  </p>
                  <p>
                    <strong>Pickup:</strong> {confirmedRequest.pickupLocation} on {confirmedRequest.travelDate}
                  </p>
                  <p>
                    <strong>Driver:</strong> Native Skardu Chauffeur Included
                  </p>
                </div>
                <div className="flex justify-center gap-3 pt-2">
                  <a
                    href={`https://wa.me/923484511415?text=${encodeURIComponent(
                      `Hello V Travels, I booked vehicle ${confirmedRequest.vehicleType} with reference ${confirmedRequest.reference}. Please confirm driver details.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 bg-[#25D366] text-white font-bold rounded-xl text-xs flex items-center gap-2"
                  >
                    <PhoneCall className="w-4 h-4" /> Confirm on WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleRentalSubmit} className="space-y-4 text-xs">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#D97706]">
                    Vehicle Reservation
                  </span>
                  <h3 className="text-xl font-bold font-serif text-[#3D4A3E]">{selectedVehicle.name}</h3>
                  <p className="text-xs text-[#8D867C]">{selectedVehicle.capacity} • Native Mountain Driver Included</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Pickup Location *</label>
                    <select
                      value={pickupLocation}
                      onChange={(e) => setPickupLocation(e.target.value)}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                    >
                      <option value="Skardu Airport (KDU)">Skardu Airport (KDU)</option>
                      <option value="Gamba Bazar Skardu Office">Gamba Bazar Skardu Office</option>
                      <option value="Shangrila Resort Kachura">Shangrila Resort Kachura</option>
                      <option value="Shigar Serena Fort">Shigar Serena Fort</option>
                      <option value="Islamabad / Rawalpindi">Islamabad / Rawalpindi</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Tour / Travel Date *</label>
                    <input
                      type="date"
                      required
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Rental Duration (Days)</label>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={rentalDays}
                      onChange={(e) => setRentalDays(Number(e.target.value))}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Fuel Option</label>
                    <select
                      value={withFuel ? 'withFuel' : 'withoutFuel'}
                      onChange={(e) => setWithFuel(e.target.value === 'withFuel')}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                    >
                      <option value="withFuel">With Mountain Driver & Fuel</option>
                      <option value="withoutFuel">With Driver (Self-Fuel)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Intended Itinerary / Valleys</label>
                  <input
                    type="text"
                    value={destinationRoute}
                    onChange={(e) => setDestinationRoute(e.target.value)}
                    placeholder="e.g. Skardu, Deosai, Upper Kachura, Mantoka Waterfall"
                    className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                  />
                </div>

                {/* Customer Contact */}
                <div className="space-y-3 pt-2 border-t border-[#E5D9C3]">
                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Name"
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
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Email</label>
                      <input
                        type="email"
                        placeholder="name@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                      />
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-[#3D4A3E] text-white flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#E5D9C3] block">Estimated Total ({rentalDays} Days)</span>
                    <span className="text-base font-bold text-[#D97706]">
                      {formatPKR(selectedVehicle.dailyRate * rentalDays)}
                    </span>
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl uppercase tracking-wider text-xs shadow-lg transition-all"
                  >
                    {submitting ? 'Submitting...' : 'Confirm 4x4 Booking'}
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
