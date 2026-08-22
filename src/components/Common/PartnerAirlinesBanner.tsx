import React from 'react';
import { Plane, Bus, ShieldCheck, Building } from 'lucide-react';

const PARTNERS = [
  { name: 'PIA', type: 'Airline', desc: 'Direct Skardu Flights' },
  { name: 'Airblue', type: 'Airline', desc: 'Domestic & Gulf Routes' },
  { name: 'Fly Jinnah', type: 'Airline', desc: 'Low Fare Travel' },
  { name: 'SereneAir', type: 'Airline', desc: 'Comfort & Baggage' },
  { name: 'Emirates', type: 'Airline', desc: 'Global Connections' },
  { name: 'Serena Hotels', type: 'Hotel', desc: 'Shigar & Khaplu Forts' },
  { name: 'Shangrila Resort', type: 'Hotel', desc: 'Lower Kachura Lake' },
  { name: 'Faisal Movers', type: 'Bus Operator', desc: 'Executive & Sleeper' },
  { name: 'Mashabrum Tours', type: 'Bus Operator', desc: 'Skardu Sleeper Coach' },
  { name: 'Silk Line', type: 'Bus Operator', desc: 'Northern Routes' }
];

export const PartnerAirlinesBanner: React.FC = () => {
  return (
    <section className="py-10 sm:py-14 bg-[#FDFCF9] border-y border-[#E5D9C3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F2EDE4] text-[#3D4A3E] border border-[#E5D9C3] text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D97706]" />
            <span>Authorized Official Partners</span>
          </div>
          <h3 className="text-xl sm:text-3xl font-black font-serif text-[#3D4A3E]">
            Partner Airlines, Bus Coaches & Luxury Heritage Hotels
          </h3>
          <p className="text-[#8D867C] text-xs sm:text-sm mt-1">
            Real-time seat inventories, instant PNR confirmation, official ticketing desks, and guaranteed local rates.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
          {PARTNERS.map((p) => (
            <div
              key={p.name}
              className="p-4 rounded-2xl border border-[#E5D9C3] bg-white hover:bg-[#F2EDE4]/60 hover:border-[#3D4A3E] hover:shadow-md transition-all text-center group flex flex-col items-center justify-center"
            >
              <div className="w-10 h-10 rounded-xl bg-[#F2EDE4] flex items-center justify-center text-[#3D4A3E] mb-2 group-hover:bg-[#3D4A3E] group-hover:text-white transition">
                {p.type === 'Airline' && <Plane className="w-5 h-5" />}
                {p.type === 'Hotel' && <Building className="w-5 h-5" />}
                {p.type === 'Bus Operator' && <Bus className="w-5 h-5" />}
              </div>
              <p className="font-bold text-xs sm:text-sm text-[#2D2D2D] group-hover:text-[#3D4A3E]">
                {p.name}
              </p>
              <p className="text-[10px] text-[#8D867C] font-medium mt-0.5">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
