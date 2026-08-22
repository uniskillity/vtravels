import React, { useState } from 'react';
import { Download, Tag, CheckCircle2, Copy, Sparkles, Smartphone } from 'lucide-react';

export const AppDownloadBanner: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText('VTRAVELS500');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="app-download-promo-banner"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-10 sm:my-14"
    >
      <div className="bg-[#2A342B] text-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden border border-[#3D4A3E]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D97706]/20 text-[#F59E0B] border border-[#D97706]/30 text-xs font-bold uppercase tracking-wider">
              <Tag className="w-3.5 h-3.5" />
              <span>Special Online Booking Offer</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black font-serif text-white tracking-tight">
              Save PKR 500 on Your First Mountain Flight or Tour
            </h3>

            <p className="text-[#E5D9C3] text-xs sm:text-sm leading-relaxed max-w-xl">
              Use promo voucher code <span className="font-bold text-[#D97706] font-mono">VTRAVELS500</span> at checkout for instant discounts on domestic flights, luxury sleeper buses, 4x4 Prado rentals, or custom Baltistan holiday packages.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {/* Promo Code Box */}
              <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-xl border border-white/20 backdrop-blur-sm">
                <span className="text-xs text-[#E5D9C3]">Voucher:</span>
                <span className="font-mono font-bold text-[#F59E0B] text-sm tracking-wider">
                  VTRAVELS500
                </span>
                <button
                  type="button"
                  onClick={copyCode}
                  className="ml-2 text-[#E5D9C3] hover:text-white transition p-1 hover:bg-white/10 rounded"
                  title="Copy Voucher Code"
                >
                  {copied ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Book Now link */}
              <a
                href="/custom-trip"
                className="flex items-center gap-2 px-5 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-white rounded-xl shadow-md transition text-xs font-bold uppercase tracking-wider"
              >
                <Sparkles className="w-4 h-4" />
                <span>Claim Voucher Now</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-[#E5D9C3]/80 pt-2">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D97706]" /> Direct Seat Reservation
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D97706]" /> 100% Secure Checkout
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D97706]" /> Instant WhatsApp E-Ticket
              </span>
            </div>
          </div>

          {/* Visual Phone Mockup */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-64 h-76 sm:w-72 sm:h-88 rounded-3xl p-3.5 bg-[#202721] border-4 border-[#3D4A3E] shadow-2xl overflow-hidden flex flex-col justify-between">
              <div className="flex items-center justify-between text-[#E5D9C3] text-[10px] px-2 pt-1 border-b border-[#3D4A3E] pb-2">
                <span className="font-bold text-white">V Travels Skardu</span>
                <span className="bg-[#D97706] text-white text-[9px] px-1.5 py-0.5 rounded font-bold">
                  Verified Local Agency
                </span>
              </div>

              <div className="my-auto space-y-2 text-center p-2">
                <div className="w-12 h-12 rounded-xl bg-[#3D4A3E] mx-auto flex items-center justify-center text-[#D97706] shadow-lg font-bold text-lg font-serif">
                  VT
                </div>
                <p className="font-bold text-xs text-white">Islamabad (ISB) ➔ Skardu (KDU)</p>
                <p className="text-[11px] text-[#E5D9C3]">PIA Flight PK-451 • Seat 4A Confirmed</p>
                <div className="bg-[#3D4A3E] p-2 rounded-lg border border-[#E5D9C3]/20 text-[10px] text-[#E5D9C3]">
                  E-Ticket PNR: <span className="font-mono font-bold text-[#F59E0B]">VT-782KDU</span>
                </div>
              </div>

              <div className="bg-[#D97706] text-white text-center py-2 rounded-xl text-xs font-bold shadow uppercase tracking-wider">
                E-Ticket Issued
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
