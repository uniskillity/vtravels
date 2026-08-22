import React from 'react';
import { MessageSquare } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/formatters';

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  variant?: 'floating' | 'button' | 'outline';
  className?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  message = 'Hello V Travels, I would like to inquire about your travel services in Skardu and Gilgit-Baltistan.',
  label = 'Chat on WhatsApp',
  variant = 'floating',
  className = ''
}) => {
  const url = buildWhatsAppUrl(message);

  if (variant === 'floating') {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with V Travels on WhatsApp"
        className="fixed bottom-6 right-6 z-40 bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 rounded-full shadow-2xl hover:scale-110 transition-all flex items-center gap-2 group"
      >
        <MessageSquare className="w-6 h-6 fill-current" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap text-xs font-bold pr-1">
          {label}
        </span>
      </a>
    );
  }

  if (variant === 'outline') {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border-2 border-emerald-600 text-emerald-700 font-bold text-sm hover:bg-emerald-50 transition-colors ${className}`}
      >
        <MessageSquare className="w-4 h-4 text-emerald-600" />
        {label}
      </a>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md hover:scale-[1.02] transition-all ${className}`}
    >
      <MessageSquare className="w-4 h-4 fill-current" />
      {label}
    </a>
  );
};
