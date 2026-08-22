import React, { useState } from 'react';
import { Plane, Bus, ArrowRight, Clock, Building, Sparkles } from 'lucide-react';

export const PopularRoutesWidget: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'flights' | 'buses' | 'hotels'>('flights');

  const flightRoutes = [
    {
      from: 'Islamabad (ISB)',
      to: 'Skardu (KDU)',
      airline: 'PIA / Airblue / Fly Jinnah',
      duration: '1h 05m (Direct)',
      price: 'Rs. 15,500',
      tag: 'Best Mountain View'
    },
    {
      from: 'Karachi (KHI)',
      to: 'Skardu (KDU)',
      airline: 'PIA Airbus A320',
      duration: '2h 30m (Direct)',
      price: 'Rs. 32,500',
      tag: 'Direct Summer Flight'
    },
    {
      from: 'Lahore (LHE)',
      to: 'Skardu (KDU)',
      airline: 'Airblue',
      duration: '1h 25m (Direct)',
      price: 'Rs. 24,500',
      tag: 'Non-stop'
    },
    {
      from: 'Islamabad (ISB)',
      to: 'Gilgit (GIL)',
      airline: 'PIA ATR-72',
      duration: '1h 05m (Direct)',
      price: 'Rs. 19,200',
      tag: 'Daily Flight'
    },
    {
      from: 'Karachi (KHI)',
      to: 'Islamabad (ISB)',
      airline: 'Serene / Fly Jinnah',
      duration: '2h 00m',
      price: 'Rs. 21,500',
      tag: 'High Frequency'
    },
    {
      from: 'Islamabad (ISB)',
      to: 'Dubai (DXB)',
      airline: 'Emirates / Airblue',
      duration: '3h 25m',
      price: 'Rs. 68,500',
      tag: 'International'
    }
  ];

  const busRoutes = [
    {
      from: 'Rawalpindi / Islamabad',
      to: 'Skardu (Gamba / Yadgar)',
      operator: 'Mashabrum Tours Sleeper',
      duration: '17h 30m',
      price: 'Rs. 5,200',
      tag: 'Executive Sleeper Berth'
    },
    {
      from: 'Rawalpindi / Islamabad',
      to: 'Skardu (Main Bazar)',
      operator: 'Silk Line Executive',
      duration: '18h 00m',
      price: 'Rs. 4,800',
      tag: 'Luxury Recliner'
    },
    {
      from: 'Lahore (Kalma / Thokar)',
      to: 'Skardu Direct',
      operator: 'K2 VIP Luxury Coach',
      duration: '20h 00m',
      price: 'Rs. 6,500',
      tag: '2x1 Luxury Seating'
    },
    {
      from: 'Rawalpindi / Islamabad',
      to: 'Gilgit (Jutial Stand)',
      operator: 'Faisal Movers Business',
      duration: '14h 00m',
      price: 'Rs. 3,800',
      tag: 'Via Babusar / KKH'
    },
    {
      from: 'Lahore (Daewoo Terminal)',
      to: 'Rawalpindi / Islamabad',
      operator: 'Daewoo Express Luxury',
      duration: '4h 30m',
      price: 'Rs. 2,450',
      tag: 'Motorway M2'
    },
    {
      from: 'Karachi (Sohrab Goth)',
      to: 'Rawalpindi / Islamabad',
      operator: 'Faisal Movers Sleeper',
      duration: '18h 00m',
      price: 'Rs. 7,800',
      tag: 'Bed Sleeper Coach'
    }
  ];

  const hotelStays = [
    {
      name: 'Serena Shigar Fort',
      location: 'Shigar Valley, Skardu',
      category: '5-Star Heritage Raja Palace',
      price: 'Rs. 42,000 / night',
      tag: 'Heritage Luxury'
    },
    {
      name: 'Shangrila Resort (Heart Lake)',
      location: 'Lower Kachura, Skardu',
      category: '4-Star Lakeside Resort & Cottages',
      price: 'Rs. 36,000 / night',
      tag: 'Iconic Lake View'
    },
    {
      name: 'Serena Khaplu Palace',
      location: 'Khaplu Valley, Ghanche',
      category: '5-Star Historical Palace Hotel',
      price: 'Rs. 38,500 / night',
      tag: 'Royal Heritage'
    },
    {
      name: 'Luxus Hunza Attabad Lake',
      location: 'Attabad Lake, Hunza',
      category: 'Luxury Turquoise Water Chalets',
      price: 'Rs. 45,000 / night',
      tag: 'Waterfront Living'
    },
    {
      name: 'Byarsa Skardu Hotel',
      location: 'Airport Road, Skardu',
      category: 'Modern Alpine Luxury Suites',
      price: 'Rs. 28,000 / night',
      tag: 'Airport Nearby'
    },
    {
      name: 'Fairy Meadows Alpine Cottages',
      location: 'Raikot, Nanga Parbat Face',
      category: 'Wooden Alpine Cabins & Bonfire',
      price: 'Rs. 18,000 / night',
      tag: 'Killer Mountain View'
    }
  ];

  return (
    <section className="py-12 sm:py-16 bg-[#F2EDE4]/50 border-b border-[#E5D9C3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Category Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#D97706] bg-[#D97706]/10 px-3 py-1 rounded-full border border-[#D97706]/20">
              Live Fare & Hotel Explorer
            </span>
            <h2 className="text-2xl sm:text-3xl font-black font-serif text-[#3D4A3E] mt-2">
              Popular Flights, Sleeper Buses & Heritage Stays
            </h2>
            <p className="text-[#8D867C] text-xs sm:text-sm mt-1">
              Guaranteed lowest rates with real-time seat availability and instant confirmation.
            </p>
          </div>

          {/* Switcher Buttons */}
          <div className="flex items-center gap-2 bg-white p-1 rounded-2xl border border-[#E5D9C3] shadow-xs shrink-0 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab('flights')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === 'flights'
                  ? 'bg-[#3D4A3E] text-white shadow-sm'
                  : 'text-[#2D2D2D] hover:bg-[#F2EDE4]'
              }`}
            >
              <Plane className="w-3.5 h-3.5" />
              <span>Flights</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('buses')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === 'buses'
                  ? 'bg-[#3D4A3E] text-white shadow-sm'
                  : 'text-[#2D2D2D] hover:bg-[#F2EDE4]'
              }`}
            >
              <Bus className="w-3.5 h-3.5" />
              <span>Buses</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('hotels')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === 'hotels'
                  ? 'bg-[#3D4A3E] text-white shadow-sm'
                  : 'text-[#2D2D2D] hover:bg-[#F2EDE4]'
              }`}
            >
              <Building className="w-3.5 h-3.5" />
              <span>Hotels</span>
            </button>
          </div>
        </div>

        {/* Content Grids */}
        {activeTab === 'flights' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {flightRoutes.map((f, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-5 border border-[#E5D9C3] hover:border-[#3D4A3E] hover:shadow-lg transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#F2EDE4] text-[#3D4A3E] px-2 py-0.5 rounded-full border border-[#E5D9C3]">
                      {f.airline}
                    </span>
                    <span className="text-[10px] font-bold bg-[#D97706]/15 text-[#B45309] px-2 py-0.5 rounded">
                      {f.tag}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 my-2">
                    <span className="font-bold text-sm sm:text-base text-[#2D2D2D]">{f.from}</span>
                    <ArrowRight className="w-4 h-4 text-[#D97706] group-hover:translate-x-1 transition" />
                    <span className="font-bold text-sm sm:text-base text-[#3D4A3E]">{f.to}</span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-[#8D867C]">
                    <Clock className="w-3.5 h-3.5 text-[#8D867C]" />
                    <span>{f.duration}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#E5D9C3]/60 mt-4">
                  <div>
                    <p className="text-[10px] text-[#8D867C]">Starts from</p>
                    <p className="font-black text-sm sm:text-base text-[#3D4A3E]">{f.price}</p>
                  </div>
                  <a
                    href={`/airline-tickets?from=${encodeURIComponent(f.from)}&to=${encodeURIComponent(f.to)}`}
                    className="px-3.5 py-1.5 rounded-xl bg-[#3D4A3E] group-hover:bg-[#D97706] text-white text-xs font-bold transition shadow-xs"
                  >
                    Book Ticket
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'buses' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {busRoutes.map((b, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-5 border border-[#E5D9C3] hover:border-[#3D4A3E] hover:shadow-lg transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#F2EDE4] text-[#3D4A3E] px-2 py-0.5 rounded-full border border-[#E5D9C3]">
                      {b.operator}
                    </span>
                    <span className="text-[10px] font-bold bg-[#3D4A3E]/10 text-[#3D4A3E] px-2 py-0.5 rounded">
                      {b.tag}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 my-2">
                    <span className="font-bold text-xs sm:text-sm text-[#2D2D2D]">{b.from}</span>
                    <ArrowRight className="w-4 h-4 text-[#D97706] group-hover:translate-x-1 transition" />
                    <span className="font-bold text-xs sm:text-sm text-[#3D4A3E]">{b.to}</span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-[#8D867C]">
                    <Clock className="w-3.5 h-3.5 text-[#8D867C]" />
                    <span>{b.duration}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#E5D9C3]/60 mt-4">
                  <div>
                    <p className="text-[10px] text-[#8D867C]">Starts from</p>
                    <p className="font-black text-sm sm:text-base text-[#3D4A3E]">{b.price}</p>
                  </div>
                  <a
                    href={`/transport?from=${encodeURIComponent(b.from)}&to=${encodeURIComponent(b.to)}`}
                    className="px-3.5 py-1.5 rounded-xl bg-[#3D4A3E] group-hover:bg-[#D97706] text-white text-xs font-bold transition shadow-xs"
                  >
                    Select Seat
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'hotels' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {hotelStays.map((h, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-5 border border-[#E5D9C3] hover:border-[#3D4A3E] hover:shadow-lg transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#F2EDE4] text-[#3D4A3E] px-2 py-0.5 rounded-full border border-[#E5D9C3]">
                      {h.location}
                    </span>
                    <span className="text-[10px] font-bold bg-[#D97706]/15 text-[#B45309] px-2 py-0.5 rounded">
                      {h.tag}
                    </span>
                  </div>

                  <h3 className="font-bold text-sm sm:text-base text-[#2D2D2D] my-1 group-hover:text-[#3D4A3E]">
                    {h.name}
                  </h3>

                  <p className="text-xs text-[#8D867C]">{h.category}</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#E5D9C3]/60 mt-4">
                  <div>
                    <p className="text-[10px] text-[#8D867C]">Starting rate</p>
                    <p className="font-black text-sm sm:text-base text-[#3D4A3E]">{h.price}</p>
                  </div>
                  <a
                    href={`/hotels?hotel=${encodeURIComponent(h.name)}`}
                    className="px-3.5 py-1.5 rounded-xl bg-[#3D4A3E] group-hover:bg-[#D97706] text-white text-xs font-bold transition shadow-xs"
                  >
                    Reserve Stay
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
