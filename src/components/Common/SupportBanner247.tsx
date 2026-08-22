import React from 'react';
import { Phone, MessageSquare, Clock, MapPin } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

export const SupportBanner247: React.FC = () => {
  const { settings } = useSettings();

  return (
    <section
      id="customer-support-section"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-8 sm:my-12"
    >
      <div className="bg-[#2A342B] text-white py-8 sm:py-10 px-5 sm:px-8 lg:px-10 rounded-2xl sm:rounded-3xl shadow-xl border border-[#3D4A3E] relative overflow-hidden">
        {/* Background ambient accents */}
        <div className="absolute right-0 top-0 w-80 h-80 bg-[#D97706]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 w-72 h-72 bg-[#3D4A3E]/40 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left: Agent Info & Copy */}
          <div className="lg:col-span-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5">
            <div className="relative shrink-0">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-[#D97706]/50 shadow-xl bg-[#3D4A3E]">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80"
                  alt="24/7 Travel Support Desk"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-[#D97706] text-white rounded-full p-1 border-2 border-[#2A342B] shadow">
                <Clock className="w-3 h-3" />
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="text-[10px] sm:text-[11px] font-bold tracking-wider uppercase bg-[#3D4A3E] text-[#E5D9C3] px-2.5 py-0.5 rounded-full border border-[#E5D9C3]/20">
                  24/7 Desk at Gamba Skardu
                </span>
                <span className="flex items-center gap-1 text-[11px] text-[#E5D9C3] font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Live Online
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-black font-serif text-white tracking-tight">
                Need urgent flight, bus, or 4x4 booking help?
              </h3>
              <p className="text-[#E5D9C3]/80 text-xs sm:text-sm mt-0.5 max-w-md">
                Our native Skardu operations team assists with weather updates, Babusar pass status, and custom itineraries.
              </p>
            </div>
          </div>

          {/* Right: Quick Call & WhatsApp Action Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Phone Card */}
            <a
              id="support-call-btn"
              href={`tel:${settings.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-3.5 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/10 hover:bg-white/15 backdrop-blur-md border border-[#E5D9C3]/20 transition-all transform hover:-translate-y-0.5 group"
            >
              <div className="w-11 h-11 rounded-xl bg-[#D97706]/20 border border-[#D97706]/40 flex items-center justify-center text-[#D97706] group-hover:bg-[#D97706] group-hover:text-white transition shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold text-[#E5D9C3] uppercase tracking-wider">
                  Call 24/7 Hotline
                </p>
                <p className="text-sm font-bold text-white font-mono tracking-wide truncate">
                  {settings.phone}
                </p>
                <p className="text-[10px] text-[#D97706] mt-0.5">Instant Ticket Support</p>
              </div>
            </a>

            {/* WhatsApp Card */}
            <a
              id="support-whatsapp-btn"
              href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}?text=Hello%20V%20Travels,%20I%20need%20assistance%20with%20flight/bus/hotel/tour%20booking`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-[#D97706]/20 hover:bg-[#D97706]/30 backdrop-blur-md border border-[#D97706]/40 transition-all transform hover:-translate-y-0.5 group"
            >
              <div className="w-11 h-11 rounded-xl bg-[#D97706] flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold text-[#FDFCF9] uppercase tracking-wider">
                  WhatsApp 24/7
                </p>
                <p className="text-sm font-bold text-white font-mono tracking-wide truncate">
                  {settings.whatsapp}
                </p>
                <p className="text-[10px] text-[#E5D9C3] mt-0.5">Direct Chat with Skardu Desk</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
