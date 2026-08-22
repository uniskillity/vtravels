import React from 'react';
import { Destination } from '../../types';
import { MapPin, Calendar, Clock, ArrowRight } from 'lucide-react';

interface DestinationCardProps {
  destination: Destination;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({ destination }) => {
  return (
    <a
      href={`/destinations/${destination.slug}`}
      className="group bg-white rounded-2xl overflow-hidden border border-[#E5D9C3] shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
    >
      <div className="relative h-56 overflow-hidden bg-[#F2EDE4]">
        <img
          src={destination.heroImage}
          alt={destination.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2A342B]/90 via-[#2A342B]/30 to-transparent" />

        <div className="absolute top-3 left-3 bg-[#3D4A3E] text-[#FDFCF9] text-[10px] font-bold px-3 py-1 rounded-md flex items-center shadow-xs">
          <MapPin className="w-3 h-3 mr-1 text-[#D97706]" />
          {destination.location || 'Gilgit-Baltistan'}
        </div>

        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h3 className="text-xl font-bold font-serif leading-tight group-hover:text-[#D97706] transition-colors">
            {destination.name}
          </h3>
          <p className="text-xs text-[#E5D9C3] mt-1 line-clamp-1 italic">
            {destination.tagline}
          </p>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <p className="text-xs text-[#8D867C] line-clamp-2 leading-relaxed">
          {destination.description}
        </p>

        <div className="space-y-2 pt-2 border-t border-[#E5D9C3] text-xs text-[#8D867C] font-medium">
          <div className="flex items-center justify-between">
            <span className="flex items-center">
              <Calendar className="w-3.5 h-3.5 mr-1 text-[#D97706]" /> Best Season:
            </span>
            <span className="font-semibold text-[#2D2D2D]">{destination.bestTimeToVisit}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="flex items-center">
              <Clock className="w-3.5 h-3.5 mr-1 text-[#D97706]" /> Rec. Stay:
            </span>
            <span className="font-semibold text-[#2D2D2D]">{destination.recommendedDuration}</span>
          </div>
        </div>

        <div className="pt-2 text-[#D97706] font-bold text-xs uppercase tracking-wider flex items-center justify-end group-hover:translate-x-1 transition-transform">
          Explore {destination.name} <ArrowRight className="w-4 h-4 ml-1" />
        </div>
      </div>
    </a>
  );
};
