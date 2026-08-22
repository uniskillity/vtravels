import React from 'react';
import { Tour } from '../../types';
import { formatPKR } from '../../utils/formatters';
import { Clock, MapPin, Star, ArrowRight, ShieldCheck } from 'lucide-react';

interface TourCardProps {
  tour: Tour;
}

export const TourCard: React.FC<TourCardProps> = ({ tour }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-[#E5D9C3] shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group">
      {/* Cover Image & Badges */}
      <div className="relative h-52 overflow-hidden bg-[#F2EDE4]">
        <img
          src={tour.coverImage}
          alt={tour.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2A342B]/80 via-transparent to-transparent" />

        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="bg-[#3D4A3E] text-[#FDFCF9] text-[10px] font-bold px-2.5 py-1 rounded-md flex items-center shadow-xs">
            <MapPin className="w-3 h-3 mr-1 text-[#D97706]" />
            {tour.destination}
          </span>
          {tour.tourType && (
            <span className="bg-[#D97706] text-white text-[10px] font-bold px-2.5 py-1 rounded-md shadow-xs">
              {tour.tourType}
            </span>
          )}
        </div>

        <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end text-white">
          <div className="flex items-center text-xs font-semibold bg-[#2A342B]/80 backdrop-blur-md px-2.5 py-1 rounded-lg">
            <Clock className="w-3.5 h-3.5 mr-1 text-[#D97706]" />
            {tour.duration}
          </div>
          <div className="flex items-center text-xs font-bold text-amber-300 bg-[#2A342B]/80 backdrop-blur-md px-2.5 py-1 rounded-lg">
            <Star className="w-3.5 h-3.5 mr-1 fill-amber-300 text-amber-300" />
            5.0
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="text-base font-bold text-[#2D2D2D] font-serif group-hover:text-[#3D4A3E] transition-colors line-clamp-1">
            {tour.title}
          </h3>
          <p className="text-xs text-[#8D867C] mt-2 line-clamp-2 leading-relaxed">
            {tour.shortDescription}
          </p>
        </div>

        {/* Pricing & CTA */}
        <div className="pt-3 border-t border-[#E5D9C3] flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-[#8D867C] block tracking-wider">
              Starting From
            </span>
            <span className="text-lg font-black text-[#3D4A3E] font-serif">
              {formatPKR(tour.price)}
            </span>
            <span className="text-[10px] text-[#8D867C] font-normal"> / person</span>
          </div>

          <div className="flex items-center space-x-2">
            <a
              href={`/tours/${tour.slug}`}
              className="text-[11px] font-bold uppercase tracking-wider text-[#D97706] hover:text-[#B45309] flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
            >
              Details <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
