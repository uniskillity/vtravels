import React, { useState, useEffect } from 'react';
import { VisaService, VisaApplication } from '../../types';
import { apiService } from '../../services/api';
import { useToast } from '../UI/Toast';
import { useAuth } from '../../context/AuthContext';
import { formatPKR } from '../../utils/formatters';
import {
  Globe,
  CheckCircle2,
  Clock,
  FileText,
  Calendar,
  Users,
  ShieldCheck,
  PhoneCall,
  Search,
  X,
  Sparkles
} from 'lucide-react';

export const VisaServicesModule: React.FC = () => {
  const { showToast } = useToast();
  const { user } = useAuth();

  const [visas, setVisas] = useState<VisaService[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVisa, setSelectedVisa] = useState<VisaService | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Application Form
  const [applicantName, setApplicantName] = useState(user?.name || '');
  const [passportNumber, setPassportNumber] = useState('');
  const [passportExpiry, setPassportExpiry] = useState('');
  const [dob, setDob] = useState('');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [travelDate, setTravelDate] = useState(
    new Date(Date.now() + 86400000 * 14).toISOString().split('T')[0]
  );
  const [numberOfApplicants, setNumberOfApplicants] = useState(1);
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedApp, setConfirmedApp] = useState<VisaApplication | null>(null);

  useEffect(() => {
    apiService
      .getVisas()
      .then((data) => setVisas(data))
      .catch((err) => console.error('Failed to load visas', err))
      .finally(() => setLoading(false));
  }, []);

  const handleOpenApply = (visa: VisaService) => {
    setSelectedVisa(visa);
    setModalOpen(true);
    setConfirmedApp(null);
  };

  const handleApplicationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVisa) return;
    if (!applicantName || !passportNumber || !phone) {
      showToast('error', 'Incomplete Form', 'Please complete applicant name, passport number, and phone.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        visaServiceId: selectedVisa.id,
        country: selectedVisa.country,
        visaType: selectedVisa.visaType,
        applicantName,
        passportNumber,
        passportExpiry: passportExpiry || '2030-01-01',
        dob: dob || '1995-01-01',
        nationality: 'Pakistani',
        email: email || 'guest@vtravels.com',
        phone,
        travelDate,
        numberOfApplicants,
        totalAmount: selectedVisa.pricePKR * numberOfApplicants,
        notes,
        userId: user?.id
      };

      const res = await apiService.createVisaApplication(payload);
      setConfirmedApp(res.application);
      showToast('success', 'Application Submitted!', `Reference: ${res.application.reference}`);
    } catch (err: any) {
      showToast('error', 'Submission Failed', err.message || 'Unable to submit visa application.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* BANNER */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5D9C3] shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#D97706]">
            Official V Travels Visa Consultancy
          </span>
          <h3 className="text-2xl font-bold font-serif text-[#3D4A3E]">
            Worldwide E-Visa & Tourist Visa Processing for Pakistani Citizens
          </h3>
          <p className="text-xs text-[#8D867C] max-w-xl mt-1">
            Express processing for UAE, Saudi Umrah, Turkey, Azerbaijan, Malaysia, and Thailand. 100% online document submission.
          </p>
        </div>

        <a
          href={`https://wa.me/923484511415?text=${encodeURIComponent(
            'Hello V Travels, I need assistance with tourist / Umrah visa application.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold rounded-xl text-xs flex items-center gap-2 whitespace-nowrap shadow-md self-start md:self-auto"
        >
          <PhoneCall className="w-4 h-4" /> WhatsApp Visa Desk
        </a>
      </div>

      {/* VISA CARDS GRID */}
      {loading ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-[#E5D9C3] space-y-3">
          <div className="w-10 h-10 border-4 border-[#D97706] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-bold text-[#8D867C]">Loading official visa services...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visas.map((visa) => (
            <div
              key={visa.id}
              className="bg-white rounded-3xl p-6 border border-[#E5D9C3] shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 relative group"
            >
              {visa.popular && (
                <span className="absolute top-4 right-4 bg-[#D97706] text-white text-[10px] uppercase font-bold px-3 py-0.5 rounded-full">
                  High Demand
                </span>
              )}

              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <span className="text-4xl">{visa.flag}</span>
                  <div>
                    <h4 className="text-lg font-bold font-serif text-[#2D2D2D]">{visa.country}</h4>
                    <p className="text-xs text-[#8D867C] font-semibold">{visa.visaType}</p>
                  </div>
                </div>

                <p className="text-xs text-[#8D867C] leading-relaxed">{visa.description}</p>

                {/* Key specs */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#E5D9C3]/60 text-xs">
                  <div className="p-2 bg-[#F2EDE4]/60 rounded-xl">
                    <span className="text-[10px] text-[#8D867C] block font-bold">Processing Time</span>
                    <span className="font-bold text-[#3D4A3E] flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#D97706]" /> {visa.processingTime}
                    </span>
                  </div>
                  <div className="p-2 bg-[#F2EDE4]/60 rounded-xl">
                    <span className="text-[10px] text-[#8D867C] block font-bold">Visa Validity</span>
                    <span className="font-bold text-[#3D4A3E]">{visa.validity}</span>
                  </div>
                </div>

                {/* Required Documents */}
                <div className="space-y-1 pt-2 text-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8D867C] block">
                    Required Documents:
                  </span>
                  {visa.requiredDocuments.map((doc, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 text-[#3D4A3E]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="text-[11px] font-semibold">{doc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price & Apply */}
              <div className="pt-4 border-t border-[#E5D9C3]/60 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-[#8D867C] uppercase font-bold block">Consultancy & Govt Fee</span>
                  <span className="text-lg font-black font-serif text-[#D97706]">{formatPKR(visa.pricePKR)}</span>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenApply(visa)}
                  className="px-4 py-2 bg-[#3D4A3E] hover:bg-[#D97706] text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all"
                >
                  Apply Online
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* APPLICATION MODAL */}
      {modalOpen && selectedVisa && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 border border-[#E5D9C3] shadow-2xl relative space-y-6 my-8 animate-in fade-in zoom-in-95">
            <button
              type="button"
              onClick={() => {
                setModalOpen(false);
                setConfirmedApp(null);
              }}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#F2EDE4] hover:bg-[#E5D9C3] flex items-center justify-center text-[#3D4A3E]"
            >
              <X className="w-4 h-4" />
            </button>

            {confirmedApp ? (
              <div className="text-center space-y-4 py-4">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold font-serif text-[#3D4A3E]">Visa Application Received!</h3>
                <p className="text-xs text-[#8D867C]">
                  Your application reference code is{' '}
                  <strong className="text-[#D97706] font-mono text-sm">{confirmedApp.reference}</strong>.
                </p>
                <div className="p-4 bg-[#F2EDE4] rounded-2xl text-xs text-left space-y-1">
                  <p>
                    <strong>Country:</strong> {confirmedApp.country} ({confirmedApp.visaType})
                  </p>
                  <p>
                    <strong>Applicant:</strong> {confirmedApp.applicantName} (Passport: {confirmedApp.passportNumber})
                  </p>
                  <p>
                    <strong>Total Fee:</strong> {formatPKR(confirmedApp.totalAmount)}
                  </p>
                </div>
                <div className="flex justify-center gap-3 pt-2">
                  <a
                    href={`https://wa.me/923484511415?text=${encodeURIComponent(
                      `Hello V Travels, I applied for ${confirmedApp.country} visa with reference ${confirmedApp.reference}. Here are my passport scans.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 bg-[#25D366] text-white font-bold rounded-xl text-xs flex items-center gap-2"
                  >
                    <PhoneCall className="w-4 h-4" /> Send Documents on WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleApplicationSubmit} className="space-y-4 text-xs">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#D97706]">
                    Online Visa Application
                  </span>
                  <h3 className="text-xl font-bold font-serif text-[#3D4A3E]">
                    {selectedVisa.flag} {selectedVisa.country} - {selectedVisa.visaType}
                  </h3>
                  <p className="text-xs text-[#8D867C]">
                    Processing Time: {selectedVisa.processingTime} • Fee: {formatPKR(selectedVisa.pricePKR)} / applicant
                  </p>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Primary Applicant Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Full name as printed on Passport"
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Passport Number *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. BL9876543"
                      value={passportNumber}
                      onChange={(e) => setPassportNumber(e.target.value)}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold uppercase font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Passport Expiry Date</label>
                    <input
                      type="date"
                      value={passportExpiry}
                      onChange={(e) => setPassportExpiry(e.target.value)}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Intended Travel Date</label>
                    <input
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Number of Applicants</label>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={numberOfApplicants}
                      onChange={(e) => setNumberOfApplicants(Number(e.target.value))}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                    />
                  </div>
                </div>

                {/* Contact */}
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#E5D9C3]">
                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">WhatsApp Phone *</label>
                    <input
                      type="text"
                      required
                      placeholder="+92 348 4511415"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#8D867C] mb-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="name@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#FDFCF9] border border-[#E5D9C3] rounded-xl p-2.5 font-bold"
                    />
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-[#3D4A3E] text-white flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#E5D9C3] block">
                      Total Fee ({numberOfApplicants} Applicant{numberOfApplicants > 1 ? 's' : ''})
                    </span>
                    <span className="text-lg font-black font-serif text-[#D97706]">
                      {formatPKR(selectedVisa.pricePKR * numberOfApplicants)}
                    </span>
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl uppercase tracking-wider text-xs shadow-lg transition-all"
                  >
                    {submitting ? 'Submitting...' : 'Submit Application'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
