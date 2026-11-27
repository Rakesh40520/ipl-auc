import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SubjectDirectory } from './components/SubjectDirectory';
import { Eli5Interactive } from './components/Eli5Interactive';
import { PricingTiers } from './components/PricingTiers';
import { Testimonials } from './components/Testimonials';
import { TopperVault } from './components/TopperVault';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { MyBookingsModal } from './components/MyBookingsModal';
import { AdminPortal } from './components/AdminPortal';
import { Subject, PricingTier, Booking } from './types';
import { getBookings } from './utils/storage';
import { sounds } from './utils/audio';
import { Calendar, Sparkles } from 'lucide-react';

export function App() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isMyBookingsOpen, setIsMyBookingsOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Selected state when triggering booking from subject/tier/concept cards
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [selectedTier, setSelectedTier] = useState<PricingTier | null>(null);
  const [selectedConceptTopic, setSelectedConceptTopic] = useState<string>('');

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load initial bookings from localStorage
  useEffect(() => {
    setBookings(getBookings());
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleOpenBooking = (subject?: Subject, tier?: PricingTier, concept?: string) => {
    sounds.playTap();
    if (subject) setSelectedSubject(subject);
    if (tier) setSelectedTier(tier);
    if (concept) setSelectedConceptTopic(concept);
    setIsBookingOpen(true);
  };

  const handleBookingConfirmed = (newBooking: Booking) => {
    setBookings(prev => [newBooking, ...prev]);
    showToast(`🎉 Session booked successfully! Ref: ${newBooking.id}`);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white relative">
      
      {/* Toast Alert Banner */}
      {toastMessage && (
        <div className="fixed top-24 right-4 z-50 p-4 rounded-2xl bg-emerald-600 text-white font-bold text-xs sm:text-sm shadow-2xl flex items-center gap-2.5 animate-bounce">
          <Sparkles className="w-5 h-5 text-amber-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Navbar */}
      <Navbar
        onOpenBooking={() => handleOpenBooking()}
        onOpenMyBookings={() => setIsMyBookingsOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        bookingsCount={bookings.length}
      />

      {/* Main Page Content */}
      <main className="flex-1">
        <Hero
          onOpenBooking={() => handleOpenBooking()}
          onScrollToSubjects={() => scrollToSection('subjects')}
          onScrollToEli5={() => scrollToSection('eli5')}
        />

        <SubjectDirectory
          onSelectSubject={(subject) => handleOpenBooking(subject, undefined, subject.keyConcepts[0])}
        />

        <Eli5Interactive
          onBookConcept={(conceptTitle) => handleOpenBooking(undefined, undefined, conceptTitle)}
        />

        <PricingTiers
          onSelectTier={(tier) => handleOpenBooking(undefined, tier)}
        />

        <Testimonials />

        <TopperVault />

        <FaqSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenBooking={() => handleOpenBooking()}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Floating Bottom Quick-Book Action Pill (Mobile & Desktop) */}
      <div className="fixed bottom-6 right-6 z-30">
        <button
          onClick={() => handleOpenBooking()}
          className="px-5 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-black text-sm shadow-2xl shadow-indigo-600/50 hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5 cursor-pointer border border-indigo-400/30"
        >
          <Calendar className="w-4 h-4 text-amber-300" />
          <span>Book Rahul (₹199+)</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </button>
      </div>

      {/* 1. Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialSubject={selectedSubject}
        initialTier={selectedTier}
        initialConceptTopic={selectedConceptTopic}
        onBookingConfirmed={handleBookingConfirmed}
      />

      {/* 2. Student My Bookings Portal */}
      <MyBookingsModal
        isOpen={isMyBookingsOpen}
        onClose={() => setIsMyBookingsOpen(false)}
        bookings={bookings}
        onBookingsUpdated={setBookings}
        onNewBookingClick={() => handleOpenBooking()}
      />

      {/* 3. Rahul's Host / Topper Admin Control Hub */}
      <AdminPortal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        bookings={bookings}
        onBookingsUpdated={setBookings}
      />

    </div>
  );
}

export default App;
