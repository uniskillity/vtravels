import React, { useState, useEffect } from 'react';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/UI/Breadcrumbs';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/api';
import { Booking } from '../types';
import { formatPKR } from '../utils/formatters';
import { CalendarCheck, Clock, MapPin, User, LogOut, CheckCircle, AlertCircle } from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { user, logout } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      apiService
        .getBookings(user.id, user.email)
        .then((data) => setBookings(data))
        .catch((err) => console.error('Failed to load user bookings', err))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [user]);

  if (!user) {
    return (
      <div className="bg-[#FDFCF9] min-h-screen pb-20">
        <div className="max-w-md mx-auto px-4 pt-20 text-center space-y-4">
          <h2 className="text-2xl font-bold font-serif text-[#3D4A3E]">Authentication Required</h2>
          <p className="text-xs text-[#8D867C]">Please log in to view your tour bookings and request status.</p>
          <a
            href="/login"
            className="inline-block px-6 py-3 bg-[#D97706] text-white font-bold text-xs uppercase tracking-wider rounded-xl"
          >
            Go to Login
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FDFCF9] min-h-screen pb-20">
      <SEO title="My Dashboard - V Travels Skardu" description="Manage your tour bookings." />

      <div className="bg-[#2A342B] text-[#FDFCF9] py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <Breadcrumbs items={[{ label: 'Dashboard' }]} />
            <h1 className="text-2xl sm:text-3xl font-black font-serif mt-1">Welcome, {user.name}</h1>
            <p className="text-xs text-[#E5D9C3]">{user.email} • {user.phone}</p>
          </div>
          <button
            onClick={logout}
            className="px-4 py-2 bg-[#3D4A3E] hover:bg-[#3D4A3E]/80 text-[#E5D9C3] border border-[#E5D9C3]/20 rounded-xl text-xs font-bold flex items-center gap-2 w-fit"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold font-serif text-[#3D4A3E] flex items-center gap-2">
            <CalendarCheck className="w-5 h-5 text-[#D97706]" /> My Tour Bookings
          </h2>
          <span className="text-xs font-bold text-[#8D867C] bg-[#F2EDE4] px-3 py-1 rounded-full">
            {bookings.length} Record(s)
          </span>
        </div>

        {loading ? (
          <div className="bg-white p-8 rounded-3xl border border-[#E5D9C3] text-center text-xs text-[#8D867C]">
            Loading your bookings...
          </div>
        ) : bookings.length > 0 ? (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white p-6 rounded-2xl border border-[#E5D9C3] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-black text-[#D97706] bg-[#F2EDE4] px-2.5 py-0.5 rounded-md">
                      Ref: {booking.reference}
                    </span>
                    <span
                      className={`text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-md ${
                        booking.status === 'confirmed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : booking.status === 'pending'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-100 text-slate-800'
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>
                  <h3 className="text-base font-bold font-serif text-[#2D2D2D]">{booking.tourTitle}</h3>
                  <p className="text-xs text-[#8D867C]">
                    Travel Date: <strong className="text-[#2D2D2D]">{booking.travelDate}</strong> • Pickup: {booking.pickupLocation} • Travelers: {booking.adults + booking.children}
                  </p>
                </div>

                <div className="text-right border-t md:border-t-0 pt-3 md:pt-0 border-[#E5D9C3]">
                  <span className="text-[10px] font-bold text-[#8D867C] uppercase tracking-wider block">Total Cost</span>
                  <span className="text-xl font-black font-serif text-[#3D4A3E]">{formatPKR(booking.totalAmount)}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white p-12 rounded-3xl border border-[#E5D9C3] text-center space-y-3">
            <p className="text-xs text-[#8D867C]">You have no active tour bookings at the moment.</p>
            <a
              href="/tours"
              className="inline-block px-5 py-2.5 bg-[#D97706] text-white font-bold text-xs uppercase tracking-wider rounded-xl"
            >
              Browse Tour Packages
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
