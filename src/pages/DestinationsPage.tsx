import React, { useState, useEffect } from 'react';
import { SEO } from '../components/SEO';
import { DestinationCard } from '../components/Destinations/DestinationCard';
import { CardSkeleton } from '../components/UI/LoadingSkeleton';
import { Breadcrumbs } from '../components/UI/Breadcrumbs';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { apiService } from '../services/api';
import { Destination } from '../types';

export const DestinationsPage: React.FC = () => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiService
      .getDestinations()
      .then((data) => setDestinations(data))
      .catch((err) => console.error('Failed to load destinations', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-[#FDFCF9] min-h-screen pb-20">
      <SEO
        title="Destinations in Skardu & Gilgit-Baltistan"
        description="Explore top destinations in Gilgit-Baltistan including Skardu Valley, Hunza Valley, Deosai Plains, Fairy Meadows, Shigar, Khaplu, and Kachura Lakes."
      />

      <div className="bg-[#2A342B] text-[#FDFCF9] py-12 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-3 relative z-10">
          <Breadcrumbs items={[{ label: 'Destinations' }]} />
          <h1 className="text-3xl sm:text-4xl font-black font-serif">
            Top Destinations in Gilgit-Baltistan
          </h1>
          <p className="text-xs sm:text-sm text-[#E5D9C3] max-w-2xl">
            Explore majestic valleys, high-altitude alpine plateaus, cold desert sand dunes, and turquoise glacier lakes across Skardu and Gilgit-Baltistan.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        )}
      </div>

      <WhatsAppButton />
    </div>
  );
};
