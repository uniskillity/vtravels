import React, { useState } from 'react';
import { Search, MapPin, Calendar, Users, Filter } from 'lucide-react';

interface TourSearchBoxProps {
  onSearch?: (filters: { destination: string; date: string; travelers: number; tourType: string }) => void;
  destinations?: string[];
}

export const TourSearchBox: React.FC<TourSearchBoxProps> = ({ onSearch, destinations = [] }) => {
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [travelers, setTravelers] = useState(2);
  const [tourType, setTourType] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch({ destination, date, travelers, tourType });
    } else {
      const q = new URLSearchParams();
      if (destination) q.append('destination', destination);
      if (tourType) q.append('tourType', tourType);
      window.location.href = `/tours?${q.toString()}`;
    }
  };

  return (
    <div className="bg-[#FDFCF9]/95 backdrop-blur-xl p-5 md:p-6 rounded-3xl shadow-2xl border border-[#E5D9C3] max-w-5xl mx-auto -mt-12 relative z-20">
      <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        {/* Destination Filter */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#3D4A3E] flex items-center gap-1.5 uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-[#D97706]" /> Destination
          </label>
          <select
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full bg-[#F2EDE4] border border-[#E5D9C3] rounded-xl px-3.5 py-2.5 text-xs font-semibold text-[#2D2D2D] focus:outline-none focus:ring-2 focus:ring-[#3D4A3E]"
          >
            <option value="">All Destinations (Skardu, Hunza...)</option>
            <option value="skardu">Skardu Valley</option>
            <option value="hunza">Hunza Valley</option>
            <option value="deosai">Deosai National Park</option>
            <option value="fairy-meadows">Fairy Meadows & Nanga Parbat</option>
            {destinations.map((d) => (
              <option key={d} value={d.toLowerCase()}>
                {d}
              </option>
            ))}
          </select>
        </div>

        {/* Travel Date */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#3D4A3E] flex items-center gap-1.5 uppercase tracking-wider">
            <Calendar className="w-3.5 h-3.5 text-[#D97706]" /> Travel Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full bg-[#F2EDE4] border border-[#E5D9C3] rounded-xl px-3.5 py-2.5 text-xs font-semibold text-[#2D2D2D] focus:outline-none focus:ring-2 focus:ring-[#3D4A3E]"
          />
        </div>

        {/* Travelers & Type */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#3D4A3E] flex items-center gap-1.5 uppercase tracking-wider">
            <Users className="w-3.5 h-3.5 text-[#D97706]" /> Tour Category
          </label>
          <select
            value={tourType}
            onChange={(e) => setTourType(e.target.value)}
            className="w-full bg-[#F2EDE4] border border-[#E5D9C3] rounded-xl px-3.5 py-2.5 text-xs font-semibold text-[#2D2D2D] focus:outline-none focus:ring-2 focus:ring-[#3D4A3E]"
          >
            <option value="">All Types (Family, Honeymoon...)</option>
            <option value="Family">Family Tour</option>
            <option value="Honeymoon">Honeymoon Package</option>
            <option value="Adventure">Adventure Expedition</option>
            <option value="Group">Group Tour</option>
            <option value="Private">Private 4x4 Tour</option>
          </select>
        </div>

        {/* Search Submit */}
        <button
          type="submit"
          className="w-full bg-[#D97706] hover:bg-[#B45309] text-white font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl shadow-lg shadow-[#D97706]/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
        >
          <Search className="w-4 h-4" /> Search Tours
        </button>
      </form>
    </div>
  );
};
