import React from 'react';
import { useSettings } from '../context/SettingsContext';
import { Compass, MapPin, Phone, Mail, ArrowUpRight, Shield } from 'lucide-react';

export const Footer: React.FC = () => {
  const { settings } = useSettings();

  return (
    <footer className="bg-[#2A342B] text-[#E5D9C3] pt-16 pb-12 border-t border-[#3D4A3E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#3D4A3E]">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-[#D97706] flex items-center justify-center text-white shadow-md">
                <Compass className="w-6 h-6" />
              </div>
              <span className="text-2xl font-black text-[#FDFCF9] font-serif tracking-tight">
                V Travels
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[#E5D9C3]/80 max-w-sm">
              V Travels is a trusted local travel agency headquartered in Gamba, Skardu, Gilgit-Baltistan. We specialize in authentic mountain tours, 4x4 Prado expeditions, hotel reservations, airline ticketing, and private family & honeymoon itineraries across Northern Pakistan.
            </p>
            <div className="pt-2 flex items-center space-x-3 text-xs text-[#D97706] font-semibold">
              <Shield className="w-4 h-4 text-[#D97706]" />
              <span>Registered Local Agency in Skardu, Pakistan</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#FDFCF9] uppercase tracking-widest">Quick Navigation</h4>
            <ul className="space-y-2 text-xs font-medium text-[#E5D9C3]/80">
              <li>
                <a href="/" className="hover:text-[#D97706] transition-colors">Home</a>
              </li>
              <li>
                <a href="/tours" className="hover:text-[#D97706] transition-colors">Featured Tours</a>
              </li>
              <li>
                <a href="/destinations" className="hover:text-[#D97706] transition-colors">Explore Destinations</a>
              </li>
              <li>
                <a href="/custom-trip" className="hover:text-[#D97706] transition-colors">Custom Trip Builder</a>
              </li>
              <li>
                <a href="/about" className="hover:text-[#D97706] transition-colors">About V Travels</a>
              </li>
              <li>
                <a href="/contact" className="hover:text-[#D97706] transition-colors">Contact Us</a>
              </li>
            </ul>
          </div>

          {/* Travel Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#FDFCF9] uppercase tracking-widest">Services</h4>
            <ul className="space-y-2 text-xs font-medium text-[#E5D9C3]/80">
              <li>
                <a href="/tours" className="hover:text-[#D97706] transition-colors">Skardu Tour Packages</a>
              </li>
              <li>
                <a href="/tours?destination=hunza" className="hover:text-[#D97706] transition-colors">Hunza Valley Tours</a>
              </li>
              <li>
                <a href="/airline-tickets" className="hover:text-[#D97706] transition-colors">Airline Ticket Booking</a>
              </li>
              <li>
                <a href="/hotels" className="hover:text-[#D97706] transition-colors">Hotel Accommodations</a>
              </li>
              <li>
                <a href="/transport" className="hover:text-[#D97706] transition-colors">4x4 Prado & Car Rental</a>
              </li>
              <li>
                <a href="/custom-trip" className="hover:text-[#D97706] transition-colors">Honeymoon & Family Tours</a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#FDFCF9] uppercase tracking-widest">Gamba Skardu Office</h4>
            <ul className="space-y-3 text-xs text-[#E5D9C3]/80">
              <li className="flex items-start">
                <MapPin className="w-4 h-4 mr-2 text-[#D97706] shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-4 h-4 mr-2 text-[#D97706] shrink-0" />
                <a href={`tel:${settings.phone.replace(/\s+/g, '')}`} className="hover:text-white">
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="w-4 h-4 mr-2 text-[#D97706] shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-white">
                  {settings.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-[#D97706] font-bold hover:underline"
                >
                  Chat on WhatsApp <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & policies */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-[#E5D9C3]/60 gap-4">
          <p>© {new Date().getFullYear()} V Travels Skardu. All rights reserved. Primary Currency: PKR (Rs).</p>
          <div className="flex flex-wrap items-center gap-6 font-medium">
            <a href="/privacy-policy" className="hover:text-[#FDFCF9] transition-colors">Privacy Policy</a>
            <a href="/terms-and-conditions" className="hover:text-[#FDFCF9] transition-colors">Terms & Conditions</a>
            <a href="/terms-and-conditions#cancellation" className="hover:text-[#FDFCF9] transition-colors">Cancellation & Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
