import React, { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { SettingsProvider } from './context/SettingsContext';
import { ToastProvider } from './components/UI/Toast';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Pages
import { HomePage } from './pages/HomePage';
import { ToursPage } from './pages/ToursPage';
import { TourDetailPage } from './pages/TourDetailPage';
import { DestinationsPage } from './pages/DestinationsPage';
import { ServicePage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { LoginPage, RegisterPage } from './pages/AuthPages';
import { DashboardPage } from './pages/DashboardPage';

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  // Simple client-side router
  const renderRoute = () => {
    const path = currentPath.toLowerCase();

    if (path === '/' || path === '') {
      return <HomePage />;
    }

    if (path === '/tours' || path === '/tours/') {
      return <ToursPage />;
    }

    if (path.startsWith('/tours/')) {
      const slug = path.replace('/tours/', '');
      return <TourDetailPage slug={slug} />;
    }

    if (path === '/destinations' || path === '/destinations/') {
      return <DestinationsPage />;
    }

    if (path === '/airline-tickets' || path === '/flights' || path === '/flight-search') {
      return <ServicePage type="airline" />;
    }

    if (path === '/bus' || path === '/buses' || path === '/bus-tickets') {
      return <ServicePage type="bus" />;
    }

    if (path === '/hotels' || path === '/hotel') {
      return <ServicePage type="hotel" />;
    }

    if (path === '/transport' || path === '/car-rental') {
      return <ServicePage type="transport" />;
    }

    if (path === '/visas' || path === '/visa') {
      return <ServicePage type="visa" />;
    }

    if (path === '/custom-trip' || path === '/custom-itinerary') {
      return <ServicePage type="custom-trip" />;
    }

    if (path === '/about') {
      return <AboutPage />;
    }

    if (path === '/contact') {
      return <ContactPage />;
    }

    if (path === '/login') {
      return <LoginPage />;
    }

    if (path === '/register') {
      return <RegisterPage />;
    }

    if (path === '/dashboard' || path === '/admin' || path === '/my-bookings') {
      return <DashboardPage />;
    }

    // Default Fallback to HomePage
    return <HomePage />;
  };

  return (
    <AuthProvider>
      <SettingsProvider>
        <ToastProvider>
          <div className="flex flex-col min-h-screen bg-[#FDFCF9] text-[#2D2D2D] selection:bg-[#D97706] selection:text-white font-sans antialiased">
            <Navbar currentPath={currentPath} />
            <main className="flex-1">{renderRoute()}</main>
            <Footer />
          </div>
        </ToastProvider>
      </SettingsProvider>
    </AuthProvider>
  );
}
