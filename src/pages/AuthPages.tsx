import React, { useState } from 'react';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/UI/Breadcrumbs';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/UI/Toast';
import { User, Lock, Mail, Phone, LogIn, UserPlus } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await login(email, password);
      showToast('success', 'Logged In', 'Welcome back!');
      window.location.href = '/dashboard';
    } catch (err: any) {
      showToast('error', 'Login Failed', err.message || 'Invalid credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FDFCF9] min-h-screen pb-20">
      <SEO title="Login - V Travels Skardu" description="Sign in to view your travel bookings." />
      
      <div className="max-w-md mx-auto px-4 pt-16">
        <div className="bg-white p-8 rounded-3xl border border-[#E5D9C3] shadow-md space-y-6">
          <div className="text-center space-y-1">
            <h1 className="text-2xl font-bold font-serif text-[#3D4A3E]">Account Login</h1>
            <p className="text-xs text-[#8D867C]">Access your bookings and customized trip itineraries.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-[#2D2D2D] mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#8D867C] absolute left-3.5 top-3" />
                <input
                  type="email"
                  required
                  placeholder="admin@vtravels.pk or user@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl pl-10 pr-4 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-[#2D2D2D] mb-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#8D867C] absolute left-3.5 top-3" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl pl-10 pr-4 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-2"
            >
              {submitting ? 'Logging in...' : 'Sign In'} <LogIn className="w-4 h-4" />
            </button>

            <div className="text-center pt-2 text-xs text-[#8D867C]">
              Don't have an account?{' '}
              <a href="/register" className="font-bold text-[#D97706] hover:underline">
                Register here
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export const RegisterPage: React.FC = () => {
  const { register } = useAuth();
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await register({ name, email, phone, password });
      showToast('success', 'Account Created', 'Registration successful!');
      window.location.href = '/dashboard';
    } catch (err: any) {
      showToast('error', 'Registration Failed', err.message || 'Registration error.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FDFCF9] min-h-screen pb-20">
      <SEO title="Register - V Travels Skardu" description="Create an account to book tours." />

      <div className="max-w-md mx-auto px-4 pt-12">
        <div className="bg-white p-8 rounded-3xl border border-[#E5D9C3] shadow-md space-y-6">
          <div className="text-center space-y-1">
            <h1 className="text-2xl font-bold font-serif text-[#3D4A3E]">Create Account</h1>
            <p className="text-xs text-[#8D867C]">Register for quick trip bookings and support.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-[#2D2D2D] mb-1">Full Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Zain Malik"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3.5 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-[#D97706]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#2D2D2D] mb-1">Email Address *</label>
              <input
                type="email"
                required
                placeholder="zain@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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

            <div>
              <label className="block font-bold text-[#2D2D2D] mb-1">Password *</label>
              <input
                type="password"
                required
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#F2EDE4]/60 border border-[#E5D9C3] rounded-xl px-3.5 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-[#D97706]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 bg-[#D97706] hover:bg-[#B45309] text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-2"
            >
              {submitting ? 'Creating Account...' : 'Register'} <UserPlus className="w-4 h-4" />
            </button>

            <div className="text-center pt-2 text-xs text-[#8D867C]">
              Already have an account?{' '}
              <a href="/login" className="font-bold text-[#D97706] hover:underline">
                Sign In
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
