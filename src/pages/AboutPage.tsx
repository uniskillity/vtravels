import React from 'react';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/UI/Breadcrumbs';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { useSettings } from '../context/SettingsContext';
import { MapPin, PhoneCall, Mail, Compass, ShieldCheck, HeartHandshake, Car, Users } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { settings } = useSettings();

  return (
    <div className="bg-[#FDFCF9] min-h-screen pb-20">
      <SEO
        title="About V Travels Skardu - Native Travel Agency"
        description="Learn about V Travels based in Gamba Bazar Skardu, providing native local tour guides, 4x4 Prado jeeps, hotel bookings, and flights across Gilgit-Baltistan."
      />

      <div className="bg-[#2A342B] text-[#FDFCF9] py-12 px-4">
        <div className="max-w-7xl mx-auto space-y-3">
          <Breadcrumbs items={[{ label: 'About Us' }]} />
          <h1 className="text-3xl sm:text-4xl font-black font-serif">About V Travels Skardu</h1>
          <p className="text-xs sm:text-sm text-[#E5D9C3] max-w-2xl">
            Native travel experts operating from Main Bazar Gamba, Skardu, Gilgit-Baltistan.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <span className="text-xs font-bold text-[#D97706] uppercase tracking-wider bg-[#F2EDE4] px-3 py-1 rounded-full border border-[#E5D9C3]">
              Local Balti Roots
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#3D4A3E]">
              Your Trusted Local Guide to Northern Pakistan
            </h2>
            <p className="text-xs sm:text-sm text-[#2D2D2D] leading-relaxed">
              Headquartered on the 1st Floor of HBL Bank, Main Bazar Gamba Skardu, V Travels is a registered travel and tour agency offering authentic mountain experiences across Gilgit-Baltistan.
            </p>
            <p className="text-xs sm:text-sm text-[#8D867C] leading-relaxed">
              Whether navigating high-altitude mountain passes like Deosai Plains, arranging private 4x4 Toyota Prado jeeps, reserving luxury heritage resorts in Shangrila or Hunza, or securing domestic flight seats from Islamabad to Skardu Airport, our local team handles your itinerary with deep regional knowledge and Balti hospitality.
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden border border-[#E5D9C3] shadow-lg relative h-80">
            <img
              src="https://images.unsplash.com/photo-1589553416260-f586c8f1514f?auto=format&fit=crop&w=1200&q=80"
              alt="Skardu Valley Mountain V Travels"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Core Advantages */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-[#E5D9C3] shadow-xs space-y-3">
            <MapPin className="w-8 h-8 text-[#D97706]" />
            <h3 className="font-bold font-serif text-[#3D4A3E] text-base">Local Office</h3>
            <p className="text-xs text-[#8D867C]">Physical presence in Gamba Bazar Skardu to support you during your entire journey.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E5D9C3] shadow-xs space-y-3">
            <Car className="w-8 h-8 text-[#3D4A3E]" />
            <h3 className="font-bold font-serif text-[#3D4A3E] text-base">4x4 Jeep Fleet</h3>
            <p className="text-xs text-[#8D867C]">Well-maintained Toyota Prado 4x4s driven by mountain terrain specialists.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E5D9C3] shadow-xs space-y-3">
            <Users className="w-8 h-8 text-[#D97706]" />
            <h3 className="font-bold font-serif text-[#3D4A3E] text-base">Native Guides</h3>
            <p className="text-xs text-[#8D867C]">Experienced Balti & Gilgiti guides proficient in English, Urdu, and local dialects.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E5D9C3] shadow-xs space-y-3">
            <ShieldCheck className="w-8 h-8 text-[#3D4A3E]" />
            <h3 className="font-bold font-serif text-[#3D4A3E] text-base">24/7 Assistance</h3>
            <p className="text-xs text-[#8D867C]">On-ground emergency phone & WhatsApp support while traveling in Northern areas.</p>
          </div>
        </div>
      </div>

      <WhatsAppButton />
    </div>
  );
};
