import React, { useState, useEffect } from 'react';
import { SEO } from '../components/SEO';
import { TourCard } from '../components/Tours/TourCard';
import { CardSkeleton } from '../components/UI/LoadingSkeleton';
import { Breadcrumbs } from '../components/UI/Breadcrumbs';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { apiService } from '../services/api';
import { Tour } from '../types';
import { Search, Filter, Compass, Sparkles } from 'lucide-react';

export const ToursPage: React.FC = () => {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDest, setSelectedDest] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const dParam = params.get('destination') || '';
    const tParam = params.get('tourType') || '';
    if (dParam) setSelectedDest(dParam);
    if (tParam) setSelectedType(tParam);

    apiService
      .getTours({ status: 'published' })
      .then((data) => setTours(data))
      .catch((err) => console.error('Failed to load tours', err))
      .finally(() => setLoading(false));
  }, []);

  const filteredTours = tours.filter((tour) => {
    if (selectedDest && !tour.destinationSlug.toLowerCase().includes(selectedDest.toLowerCase()) && !tour.destination.toLowerCase().includes(selectedDest.toLowerCase())) {
      return false;
    }
    if (selectedType && tour.tourType !== selectedType) {
      return false;
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const match =
        tour.title.toLowerCase().includes(q) ||
        tour.destination.toLowerCase().includes(q) ||
        tour.shortDescription.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  return (
    <div className="bg-[#FDFCF9] min-h-screen pb-20">
      <SEO
        title="Skardu & Gilgit-Baltistan Tour Packages"
        description="Browse customized tour packages for Skardu, Hunza Valley, Deosai Plains, and Fairy Meadows with V Travels."
      />

      {/* Header Banner */}
      <div className="bg-[#2A342B] text-[#FDFCF9] py-12 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-3 relative z-10">
          <Breadcrumbs items={[{ label: 'Tour Packages' }]} />
          <h1 className="text-3xl sm:text-4xl font-black font-serif">
            Skardu & Gilgit-Baltistan Tour Packages
          </h1>
          <p className="text-xs sm:text-sm text-[#E5D9C3] max-w-2xl">
            Choose from our curated 4-day to 10-day tour packages including private 4x4 Prado transfers, hotel stays, and local guide services.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Search & Filter Bar */}
        <div className="bg-white p-5 rounded-2xl border border-[#E5D9C3] shadow-xs mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
            {/* Keyword Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#8D867C] absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search tour by name or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl pl-10 pr-4 py-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#D97706]"
              />
            </div>

            {/* Destination filter */}
            <select
              value={selectedDest}
              onChange={(e) => setSelectedDest(e.target.value)}
              className="bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#D97706]"
            >
              <option value="">All Destinations</option>
              <option value="skardu">Skardu Valley</option>
              <option value="hunza">Hunza Valley</option>
              <option value="deosai">Deosai National Park</option>
              <option value="fairy-meadows">Fairy Meadows</option>
            </select>

            {/* Tour Type filter */}
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#D97706]"
            >
              <option value="">All Categories</option>
              <option value="Family">Family Tours</option>
              <option value="Honeymoon">Honeymoon Tours</option>
              <option value="Adventure">Adventure Tours</option>
              <option value="Group">Group Tours</option>
              <option value="Private">Private Tours</option>
            </select>

            {/* Reset Filters */}
            <button
              onClick={() => {
                setSelectedDest('');
                setSelectedType('');
                setSearchQuery('');
              }}
              className="text-xs font-bold text-[#8D867C] hover:text-[#D97706] underline text-center"
            >
              Reset Filters
            </button>
          </div>
        </div>

        {/* Tour List */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : filteredTours.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-[#E5D9C3] p-12 text-center space-y-4 my-8">
            <div className="w-16 h-16 rounded-full bg-[#F2EDE4] text-[#3D4A3E] flex items-center justify-center mx-auto">
              <Compass className="w-8 h-8 text-[#D97706]" />
            </div>
            <h3 className="text-xl font-bold font-serif text-[#3D4A3E]">No matching tours found</h3>
            <p className="text-xs text-[#8D867C] max-w-md mx-auto">
              We couldn't find any tour matching your selected filters. You can build a customized trip tailored specifically to your needs!
            </p>
            <a
              href="/custom-trip"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#D97706] hover:bg-[#B45309] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-colors"
            >
              <Sparkles className="w-4 h-4" /> Request Custom Trip Package
            </a>
          </div>
        )}
      </div>

      <WhatsAppButton />
    </div>
  );
};
