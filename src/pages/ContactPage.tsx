import React, { useState } from 'react';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/UI/Breadcrumbs';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { useToast } from '../components/UI/Toast';
import { useSettings } from '../context/SettingsContext';
import { apiService } from '../services/api';
import { MapPin, PhoneCall, Mail, MessageSquare, Send, CheckCircle2 } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { settings } = useSettings();
  const { showToast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !message) {
      showToast('error', 'Missing Information', 'Please provide your Name, Phone Number, and Message.');
      return;
    }

    setSubmitting(true);
    try {
      await apiService.submitContact({ name, phone, email, subject, message });
      setSubmitted(true);
      showToast('success', 'Message Sent', 'Thank you! V Travels team in Gamba Skardu will respond soon.');
    } catch (err: any) {
      showToast('error', 'Failed to Send', err.message || 'Error submitting message.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FDFCF9] min-h-screen pb-20">
      <SEO
        title="Contact V Travels Skardu - Office & Phone Numbers"
        description="Contact V Travels in Gamba Bazar Skardu, Gilgit-Baltistan. Call +92 348 4511415 or WhatsApp for tour quotes and jeep rentals."
      />

      <div className="bg-[#2A342B] text-[#FDFCF9] py-12 px-4">
        <div className="max-w-7xl mx-auto space-y-3">
          <Breadcrumbs items={[{ label: 'Contact Us' }]} />
          <h1 className="text-3xl sm:text-4xl font-black font-serif">Get in Touch with V Travels</h1>
          <p className="text-xs sm:text-sm text-[#E5D9C3] max-w-2xl">
            Reach out to our Skardu main office for tour inquiries, custom quotes, or transport rentals.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Office Contact Info */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-[#E5D9C3] shadow-sm space-y-5">
              <h2 className="text-xl font-bold font-serif text-[#3D4A3E]">Office Information</h2>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F2EDE4] text-[#3D4A3E] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#D97706]" />
                </div>
                <div>
                  <h3 className="font-bold text-xs text-[#2D2D2D] uppercase tracking-wider">Address</h3>
                  <p className="text-xs text-[#8D867C] mt-0.5">{settings.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F2EDE4] text-[#3D4A3E] flex items-center justify-center shrink-0">
                  <PhoneCall className="w-5 h-5 text-[#D97706]" />
                </div>
                <div>
                  <h3 className="font-bold text-xs text-[#2D2D2D] uppercase tracking-wider">Phone / Call</h3>
                  <a href={`tel:${settings.phone.replace(/\s+/g, '')}`} className="text-xs text-[#3D4A3E] font-bold hover:underline block mt-0.5">
                    {settings.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F2EDE4] text-[#3D4A3E] flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5 text-[#D97706]" />
                </div>
                <div>
                  <h3 className="font-bold text-xs text-[#2D2D2D] uppercase tracking-wider">WhatsApp Support</h3>
                  <a
                    href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#D97706] font-bold hover:underline block mt-0.5"
                  >
                    {settings.whatsapp}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F2EDE4] text-[#3D4A3E] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#D97706]" />
                </div>
                <div>
                  <h3 className="font-bold text-xs text-[#2D2D2D] uppercase tracking-wider">Email Address</h3>
                  <p className="text-xs text-[#8D867C] mt-0.5">{settings.email}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E5D9C3] shadow-sm space-y-6">
              <div className="border-b border-[#E5D9C3] pb-4">
                <h2 className="text-xl font-bold font-serif text-[#3D4A3E]">Send Message to Skardu Office</h2>
                <p className="text-xs text-[#8D867C] mt-1">Fill out the form below and our travel consultants will respond within 24 hours.</p>
              </div>

              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#3D4A3E] text-[#FDFCF9] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8 text-[#D97706]" />
                  </div>
                  <h3 className="text-2xl font-bold font-serif text-[#3D4A3E]">Message Sent Successfully!</h3>
                  <p className="text-xs text-[#8D867C] max-w-md mx-auto">
                    Thank you for reaching out to V Travels. We have received your message and will get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-[#2D2D2D] mb-1">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Hassan Raza"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3.5 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#2D2D2D] mb-1">Phone / WhatsApp *</label>
                      <input
                        type="text"
                        required
                        placeholder="+92 300 0000000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3.5 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-[#2D2D2D] mb-1">Email Address</label>
                      <input
                        type="email"
                        placeholder="you@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3.5 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#2D2D2D] mb-1">Subject</label>
                      <input
                        type="text"
                        placeholder="e.g. Tour Quote / Transport Rental"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3.5 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-[#2D2D2D] mb-1">Message *</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Type your inquiry or message here..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl p-3.5 font-semibold focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-md shadow-[#D97706]/20 transition-all flex items-center justify-center gap-2"
                  >
                    {submitting ? 'Sending Message...' : 'Send Message'} <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <WhatsAppButton />
    </div>
  );
};
