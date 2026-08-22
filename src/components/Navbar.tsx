import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import {
  Compass,
  Menu,
  X,
  User as UserIcon,
  PhoneCall,
  CalendarCheck,
  ChevronDown,
  LogOut,
  ShieldCheck,
  Plane,
  Building,
  Car,
  MapPin,
  Sparkles
} from 'lucide-react';

interface NavbarProps {
  currentPath: string;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath }) => {
  const { user, isAdmin, logout } = useAuth();
  const { settings } = useSettings();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Tours', href: '/tours' },
    { name: 'Destinations', href: '/destinations' },
    { name: 'Flights', href: '/airline-tickets' },
    { name: 'Buses', href: '/bus' },
    { name: 'Hotels', href: '/hotels' },
    { name: '4x4 Transport', href: '/transport' },
    { name: 'Visas', href: '/visas' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' }
  ];

  const isActive = (href: string) => {
    if (href === '/') return currentPath === '/';
    return currentPath.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FDFCF9]/95 backdrop-blur-md border-b border-[#E5D9C3] shadow-xs">
      {/* Top Banner Bar */}
      <div className="bg-[#3D4A3E] text-[#FDFCF9] text-xs py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center text-[#E5D9C3]">
              <MapPin className="w-3.5 h-3.5 mr-1 text-[#D97706]" />
              Main Bazar Gamba Skardu, Gilgit-Baltistan
            </span>
            <a
              href={`tel:${settings.phone.replace(/\s+/g, '')}`}
              className="flex items-center hover:text-white transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 mr-1 text-[#D97706]" />
              {settings.phone}
            </a>
          </div>
          <div className="flex items-center space-x-4">
            <a
              href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D97706] hover:text-[#f59e0b] font-semibold transition-colors flex items-center"
            >
              WhatsApp Us 24/7
            </a>
            {isAdmin && (
              <a
                href="/admin"
                className="bg-[#D97706] hover:bg-[#B45309] text-white font-medium px-2.5 py-0.5 rounded text-[11px] flex items-center gap-1"
              >
                <ShieldCheck className="w-3 h-3" /> Admin Panel
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="/" className="flex items-center space-x-3 group">
            <div className="w-11 h-11 rounded-2xl bg-[#3D4A3E] flex items-center justify-center text-[#FDFCF9] shadow-md group-hover:scale-105 transition-transform">
              <Compass className="w-6 h-6 text-[#D97706]" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-[#3D4A3E] font-serif block leading-none">
                V Travels
              </span>
              <span className="text-[10px] font-bold text-[#D97706] uppercase tracking-[0.2em] block mt-0.5">
                Skardu • Gilgit-Baltistan
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.slice(0, 3).map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
                  isActive(link.href)
                    ? 'text-[#3D4A3E] bg-[#F2EDE4] font-bold'
                    : 'text-[#2D2D2D] hover:text-[#3D4A3E] hover:bg-[#F2EDE4]/60'
                }`}
              >
                {link.name}
              </a>
            ))}

            {/* Services Dropdown */}
            <div className="relative">
              <button
                onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                onBlur={() => setTimeout(() => setServicesDropdownOpen(false), 200)}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold flex items-center gap-1 transition-colors ${
                  ['/airline-tickets', '/hotels', '/transport', '/custom-trip'].some((p) =>
                    currentPath.startsWith(p)
                  )
                    ? 'text-[#3D4A3E] bg-[#F2EDE4] font-bold'
                    : 'text-[#2D2D2D] hover:text-[#3D4A3E] hover:bg-[#F2EDE4]/60'
                }`}
              >
                Services <ChevronDown className="w-4 h-4 opacity-70" />
              </button>

              {servicesDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-64 bg-[#FDFCF9] rounded-2xl shadow-xl border border-[#E5D9C3] py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <a
                    href="/airline-tickets"
                    className="flex items-center px-4 py-2.5 text-xs font-semibold text-[#2D2D2D] hover:bg-[#F2EDE4] hover:text-[#3D4A3E]"
                  >
                    <Plane className="w-4 h-4 mr-2 text-[#D97706]" /> Flight Tickets (Skardu / Gilgit)
                  </a>
                  <a
                    href="/bus"
                    className="flex items-center px-4 py-2.5 text-xs font-semibold text-[#2D2D2D] hover:bg-[#F2EDE4] hover:text-[#3D4A3E]"
                  >
                    <Car className="w-4 h-4 mr-2 text-[#D97706]" /> Intercity Bus Booking
                  </a>
                  <a
                    href="/hotels"
                    className="flex items-center px-4 py-2.5 text-xs font-semibold text-[#2D2D2D] hover:bg-[#F2EDE4] hover:text-[#3D4A3E]"
                  >
                    <Building className="w-4 h-4 mr-2 text-[#3D4A3E]" /> Hotels & Resorts
                  </a>
                  <a
                    href="/transport"
                    className="flex items-center px-4 py-2.5 text-xs font-semibold text-[#2D2D2D] hover:bg-[#F2EDE4] hover:text-[#3D4A3E]"
                  >
                    <Car className="w-4 h-4 mr-2 text-[#D97706]" /> 4x4 Prado & Mountain Fleet
                  </a>
                  <a
                    href="/visas"
                    className="flex items-center px-4 py-2.5 text-xs font-semibold text-[#2D2D2D] hover:bg-[#F2EDE4] hover:text-[#3D4A3E]"
                  >
                    <Sparkles className="w-4 h-4 mr-2 text-[#D97706]" /> Visa Consultancy
                  </a>
                  <a
                    href="/custom-trip"
                    className="flex items-center px-4 py-2.5 text-xs font-semibold text-[#2D2D2D] hover:bg-[#F2EDE4] hover:text-[#3D4A3E]"
                  >
                    <Sparkles className="w-4 h-4 mr-2 text-[#D97706]" /> Plan Custom Trip
                  </a>
                </div>
              )}
            </div>

            {navLinks.slice(7).map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
                  isActive(link.href)
                    ? 'text-[#3D4A3E] bg-[#F2EDE4] font-bold'
                    : 'text-[#2D2D2D] hover:text-[#3D4A3E] hover:bg-[#F2EDE4]/60'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Header Actions */}
          <div className="hidden lg:flex items-center space-x-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  onBlur={() => setTimeout(() => setUserDropdownOpen(false), 200)}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F2EDE4] hover:bg-[#E5D9C3] text-[#2D2D2D] text-sm font-semibold transition-colors"
                >
                  <UserIcon className="w-4 h-4 text-[#3D4A3E]" />
                  <span className="max-w-[120px] truncate">{user.name}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#8D867C]" />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 top-full mt-2 w-52 bg-[#FDFCF9] rounded-2xl shadow-xl border border-[#E5D9C3] py-2 z-50 animate-in fade-in duration-150">
                    <div className="px-4 py-2 border-b border-[#E5D9C3]">
                      <p className="text-xs font-bold text-[#3D4A3E] truncate">{user.name}</p>
                      <p className="text-[11px] text-[#8D867C] truncate">{user.email}</p>
                    </div>

                    <a
                      href="/dashboard"
                      className="flex items-center px-4 py-2 text-xs font-semibold text-[#2D2D2D] hover:bg-[#F2EDE4] hover:text-[#3D4A3E]"
                    >
                      <CalendarCheck className="w-4 h-4 mr-2 text-[#3D4A3E]" /> My Bookings
                    </a>

                    {isAdmin && (
                      <a
                        href="/admin"
                        className="flex items-center px-4 py-2 text-xs font-semibold text-[#2D2D2D] hover:bg-[#F2EDE4] hover:text-[#3D4A3E]"
                      >
                        <ShieldCheck className="w-4 h-4 mr-2 text-[#D97706]" /> Admin Dashboard
                      </a>
                    )}

                    <button
                      onClick={logout}
                      className="w-full text-left flex items-center px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                    >
                      <LogOut className="w-4 h-4 mr-2" /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <a
                  href="/login"
                  className="px-4 py-2 text-sm font-semibold text-[#2D2D2D] hover:text-[#3D4A3E] transition-colors"
                >
                  Login
                </a>
                <a
                  href="/register"
                  className="px-4 py-2 text-sm font-semibold text-[#3D4A3E] hover:bg-[#F2EDE4] rounded-xl transition-colors"
                >
                  Register
                </a>
              </div>
            )}

            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdUFPouNoiypBo8sTesugBspe_KnePnmUC6ph6JkoZ7r-WQYQ/viewform?pli=1"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white font-bold text-sm shadow-md shadow-[#D97706]/20 hover:scale-[1.02] transition-all flex items-center gap-1.5 uppercase tracking-wider"
            >
              <Sparkles className="w-4 h-4" /> Book Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-1 animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2.5 rounded-xl text-base font-semibold ${
                  isActive(link.href)
                    ? 'text-emerald-700 bg-emerald-50'
                    : 'text-slate-800 hover:bg-slate-100'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-200 space-y-2">
            {user ? (
              <div className="space-y-2">
                <div className="px-3 py-2 bg-slate-50 rounded-xl">
                  <p className="text-xs font-bold text-slate-900">{user.name}</p>
                  <p className="text-xs text-slate-500">{user.email}</p>
                </div>
                <a
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 text-sm font-bold text-emerald-700"
                >
                  My Dashboard & Bookings
                </a>
                {isAdmin && (
                  <a
                    href="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 text-sm font-bold text-indigo-600"
                  >
                    Admin Panel
                  </a>
                )}
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 text-sm font-bold text-rose-600"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-2.5 text-sm font-bold text-slate-800 border border-slate-300 rounded-xl"
                >
                  Login
                </a>
                <a
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-2.5 text-sm font-bold text-white bg-emerald-600 rounded-xl"
                >
                  Register
                </a>
              </div>
            )}

            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdUFPouNoiypBo8sTesugBspe_KnePnmUC6ph6JkoZ7r-WQYQ/viewform?pli=1"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-3 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white font-bold text-sm shadow-md uppercase tracking-wider"
            >
              Book Now (Flight Request)
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
