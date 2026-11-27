import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, Check, Sparkles, CreditCard, QrCode, ArrowRight, ArrowLeft, Video, ShieldCheck, Copy, ExternalLink, Download } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Subject, PricingTier, Booking, TimeSlot } from '../types';
import { SUBJECTS, PRICING_TIERS } from '../data/topperData';
import { sounds } from '../utils/audio';
import { saveBooking } from '../utils/storage';
import { createGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSubject?: Subject | null;
  initialTier?: PricingTier | null;
  initialConceptTopic?: string;
  onBookingConfirmed: (newBooking: Booking) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialSubject,
  initialTier,
  initialConceptTopic,
  onBookingConfirmed
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Step 1: Subject & Concept Topic
  const [selectedSubject, setSelectedSubject] = useState<Subject>(initialSubject || SUBJECTS[0]);
  const [selectedTier, setSelectedTier] = useState<PricingTier>(initialTier || PRICING_TIERS[1]);
  const [conceptTopic, setConceptTopic] = useState<string>(initialConceptTopic || '');
  const [additionalNotes, setAdditionalNotes] = useState<string>('');

  // Step 2: Date & Slot
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    const d = new Date();
    return d.toISOString().split('T')[0];
  });
  const [selectedSlot, setSelectedSlot] = useState<string>('05:00 PM');

  // Step 3: Student Details
  const [studentName, setStudentName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [whatsapp, setWhatsapp] = useState<string>('');
  const [college, setCollege] = useState<string>('');

  // Step 4: Payment Simulation
  const [paymentMethod, setPaymentMethod] = useState<'upi_qr' | 'gpay' | 'phonepe' | 'card'>('upi_qr');
  const [promoCode, setPromoCode] = useState<string>('');
  const [discountAmount, setDiscountAmount] = useState<number>(0);
  const [promoError, setPromoError] = useState<string>('');
  const [isProcessingPayment, setIsProcessingPayment] = useState<boolean>(false);

  // Step 5: Confirmed Booking details
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  // Sync props when modal opens with specific target
  useEffect(() => {
    if (initialSubject) setSelectedSubject(initialSubject);
    if (initialTier) setSelectedTier(initialTier);
    if (initialConceptTopic) setConceptTopic(initialConceptTopic);
  }, [initialSubject, initialTier, initialConceptTopic]);

  // Keyboard Escape listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen && step !== 4) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, step, onClose]);

  if (!isOpen) return null;

  // Compute available dates (Today, Tomorrow, +5 upcoming days)
  const availableDates = Array.from({ length: 6 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const dateStr = d.toISOString().split('T')[0];
    const dayLabel = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-US', { weekday: 'short' });
    const formatted = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return { dateStr, dayLabel, formatted };
  });

  // Time Slots
  const timeSlots: TimeSlot[] = [
    { id: 'm1', time: '10:00 AM', period: 'morning', isAvailable: true },
    { id: 'm2', time: '11:30 AM', period: 'morning', isAvailable: true },
    { id: 'a1', time: '02:00 PM', period: 'afternoon', isAvailable: true },
    { id: 'a2', time: '03:30 PM', period: 'afternoon', isAvailable: true, fillingFast: true },
    { id: 'e1', time: '05:00 PM', period: 'evening', isAvailable: true },
    { id: 'e2', time: '06:30 PM', period: 'evening', isAvailable: true, fillingFast: true },
    { id: 'e3', time: '08:00 PM', period: 'evening', isAvailable: true },
    { id: 'e4', time: '09:30 PM', period: 'evening', isAvailable: true },
  ];

  const handleApplyPromo = () => {
    sounds.playTap();
    setPromoError('');
    const code = promoCode.trim().toUpperCase();
    if (code === 'TOPPER10') {
      const disc = Math.round(selectedTier.priceInr * 0.1);
      setDiscountAmount(disc);
    } else if (code === 'SEMESTER50') {
      setDiscountAmount(50);
    } else {
      setPromoError('Invalid coupon code. Try TOPPER10 or SEMESTER50');
      setDiscountAmount(0);
    }
  };

  const finalAmount = Math.max(0, selectedTier.priceInr - discountAmount);

  const handleConfirmAndPay = () => {
    sounds.playTap();
    setIsProcessingPayment(true);

    setTimeout(() => {
      setIsProcessingPayment(false);

      // Generate random meeting room ID
      const meetId = Math.random().toString(36).substring(2, 5) + '-' +
                     Math.random().toString(36).substring(2, 6) + '-' +
                     Math.random().toString(36).substring(2, 5);
      const meetingLink = `https://meet.google.com/${meetId}`;
      const bookingId = `RN-${Math.floor(10000 + Math.random() * 90000)}`;

      const newBooking: Booking = {
        id: bookingId,
        studentName: studentName.trim() || 'Student',
        email: email.trim() || 'student@university.edu',
        whatsapp: whatsapp.trim() || '+91 9876543210',
        college: college.trim() || 'Engineering College',
        subjectId: selectedSubject.id,
        subjectName: selectedSubject.name,
        conceptTopic: conceptTopic.trim() || `${selectedSubject.name} Core Concept Breakdown`,
        additionalNotes: additionalNotes.trim(),
        tierId: selectedTier.id,
        tierName: selectedTier.name,
        durationMinutes: selectedTier.durationMinutes,
        date: selectedDate,
        timeSlot: selectedSlot,
        amountPaid: finalAmount,
        discountApplied: discountAmount,
        promoCode: promoCode.trim() ? promoCode.trim().toUpperCase() : undefined,
        paymentMethod,
        paymentStatus: 'paid',
        meetingLink,
        createdAt: new Date().toISOString()
      };

      // Persist to local storage
      saveBooking(newBooking);
      setConfirmedBooking(newBooking);
      onBookingConfirmed(newBooking);

      // Sound & Confetti celebration
      sounds.playSuccess();
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });

      setStep(5);
    }, 1200);
  };

  const handleCopyMeetingLink = (link: string) => {
    sounds.playTap();
    navigator.clipboard.writeText(link);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
      />

      {/* Modal Dialog Content */}
      <div className="relative w-full max-w-2xl glass-panel rounded-3xl border border-slate-700/80 shadow-2xl p-6 sm:p-8 z-10 max-h-[92vh] overflow-y-auto">
        
        {/* Top Bar: Close button & Steps indicator */}
        <div className="flex items-center justify-between pb-5 border-b border-slate-800">
          <div>
            <span className="text-[11px] uppercase font-bold tracking-wider text-indigo-400 block">
              1-on-1 Topper Booking • Rahul N
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              {step === 1 && "Choose Concept & Duration"}
              {step === 2 && "Select Date & Time Slot"}
              {step === 3 && "Student Details"}
              {step === 4 && "Instant Payment Checkout"}
              {step === 5 && "🎉 Booking Confirmed!"}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Dots */}
        {step < 5 && (
          <div className="flex items-center gap-2 py-4">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`h-1.5 flex-1 rounded-full transition-all ${
                  s === step
                    ? 'bg-indigo-500'
                    : s < step
                    ? 'bg-emerald-500'
                    : 'bg-slate-800'
                }`}
              />
            ))}
          </div>
        )}

        {/* ---------------- STEP 1: SUBJECT & CONCEPT TOPIC ---------------- */}
        {step === 1 && (
          <div className="space-y-6 pt-2">
            
            {/* Subject Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                1. Select Subject:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {SUBJECTS.map((sub) => (
                  <button
                    key={sub.id}
                    onClick={() => {
                      sounds.playSelect();
                      setSelectedSubject(sub);
                    }}
                    className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                      selectedSubject.id === sub.id
                        ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-sm'
                        : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span className="font-bold text-xs block truncate">{sub.name}</span>
                    <span className="text-[10px] text-indigo-400">{sub.badge}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Pricing Tier Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                2. Select Session Duration & Tier:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PRICING_TIERS.map((tier) => (
                  <button
                    key={tier.id}
                    onClick={() => {
                      sounds.playSelect();
                      setSelectedTier(tier);
                    }}
                    className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer relative ${
                      selectedTier.id === tier.id
                        ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-md'
                        : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    {tier.popular && (
                      <span className="absolute top-2 right-2 px-2 py-0.5 rounded text-[9px] font-black bg-indigo-500 text-white">
                        POPULAR
                      </span>
                    )}
                    <div className="flex items-center justify-between pr-14 mb-1">
                      <span className="font-bold text-sm">{tier.name}</span>
                      <span className="font-black text-sm text-indigo-300">₹{tier.priceInr}</span>
                    </div>
                    <span className="text-[11px] text-slate-400 block">{tier.durationMinutes} mins • {tier.tagline}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Specific Concept Doubt Input */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                3. What concept or problem do you want Rahul to explain?
              </label>
              <input
                type="text"
                placeholder="e.g., Belady's Anomaly, Semaphore code implementation, Dijkstra vs Bellman-Ford..."
                value={conceptTopic}
                onChange={(e) => setConceptTopic(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 flex justify-end">
              <button
                onClick={() => {
                  sounds.playTap();
                  setStep(2);
                }}
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm flex items-center gap-2 cursor-pointer shadow-lg shadow-indigo-600/30"
              >
                <span>Continue to Date & Time</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

        {/* ---------------- STEP 2: DATE & TIME SLOTS ---------------- */}
        {step === 2 && (
          <div className="space-y-6 pt-2">
            
            {/* Date Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                1. Pick a Day:
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {availableDates.map((item) => (
                  <button
                    key={item.dateStr}
                    onClick={() => {
                      sounds.playSelect();
                      setSelectedDate(item.dateStr);
                    }}
                    className={`p-2.5 rounded-xl text-center border transition-all cursor-pointer ${
                      selectedDate === item.dateStr
                        ? 'bg-indigo-600 text-white border-indigo-400 shadow-md'
                        : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span className="block text-[11px] font-medium opacity-80">{item.dayLabel}</span>
                    <span className="block font-black text-xs sm:text-sm">{item.formatted}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Time Slot Grid */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                  2. Pick Time Slot (IST):
                </label>
                <span className="text-[11px] text-emerald-400 font-semibold">1-on-1 Video Call</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {timeSlots.map((slot) => (
                  <button
                    key={slot.id}
                    onClick={() => {
                      sounds.playSelect();
                      setSelectedSlot(slot.time);
                    }}
                    className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                      selectedSlot === slot.time
                        ? 'bg-indigo-600/20 border-indigo-500 text-white shadow'
                        : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span className="font-extrabold text-sm block">{slot.time}</span>
                    {slot.fillingFast && (
                      <span className="text-[9px] font-bold text-amber-400 block mt-0.5">Filling Fast</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Session Format note */}
            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center gap-3 text-xs text-slate-300">
              <Video className="w-5 h-5 text-indigo-400 shrink-0" />
              <span>
                Session takes place via high-def Google Meet with digital whiteboard and code editor sharing.
              </span>
            </div>

            {/* Navigation buttons */}
            <div className="pt-4 flex items-center justify-between">
              <button
                onClick={() => {
                  sounds.playTap();
                  setStep(1);
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                onClick={() => {
                  sounds.playTap();
                  setStep(3);
                }}
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm flex items-center gap-2 cursor-pointer shadow-lg shadow-indigo-600/30"
              >
                <span>Continue to Your Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

        {/* ---------------- STEP 3: STUDENT DETAILS ---------------- */}
        {step === 3 && (
          <div className="space-y-4 pt-2">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                  Your Full Name:
                </label>
                <input
                  type="text"
                  placeholder="e.g. Yash Patel"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                  College / University:
                </label>
                <input
                  type="text"
                  placeholder="e.g. NIT Surathkal / VIT"
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                  Email (for Google Calendar Invite):
                </label>
                <input
                  type="email"
                  placeholder="name@college.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                  WhatsApp Number (for instant link):
                </label>
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                Additional Questions / Notes (Optional):
              </label>
              <textarea
                rows={2}
                placeholder="Mention any specific slides, homework questions, or professor focus areas..."
                value={additionalNotes}
                onChange={(e) => setAdditionalNotes(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500 resize-none"
              />
            </div>

            {/* Navigation buttons */}
            <div className="pt-4 flex items-center justify-between">
              <button
                onClick={() => {
                  sounds.playTap();
                  setStep(2);
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                onClick={() => {
                  sounds.playTap();
                  setStep(4);
                }}
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm flex items-center gap-2 cursor-pointer shadow-lg shadow-indigo-600/30"
              >
                <span>Proceed to Payment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

        {/* ---------------- STEP 4: PAYMENT CHECKOUT ---------------- */}
        {step === 4 && (
          <div className="space-y-6 pt-2">
            
            {/* Order Summary Receipt Box */}
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Subject & Concept:</span>
                <span className="font-bold text-white truncate max-w-[220px]">
                  {selectedSubject.name} ({conceptTopic || 'Core Concept'})
                </span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Tier & Duration:</span>
                <span className="font-bold text-indigo-300">
                  {selectedTier.name} ({selectedTier.durationMinutes} mins)
                </span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Date & Time Slot:</span>
                <span className="font-bold text-slate-200">
                  {selectedDate} at {selectedSlot}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Promo Discount:</span>
                  <span className="font-bold">-₹{discountAmount}</span>
                </div>
              )}
              <div className="pt-2 border-t border-slate-800 flex justify-between items-baseline text-sm">
                <span className="font-bold text-white">Total Amount Due:</span>
                <span className="font-black text-2xl text-emerald-400">₹{finalAmount}</span>
              </div>
            </div>

            {/* Promo Code Input */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Promo Code (Try TOPPER10 or SEMESTER50)"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="flex-1 px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none uppercase font-mono"
              />
              <button
                onClick={handleApplyPromo}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-indigo-300 font-bold text-xs cursor-pointer border border-slate-700"
              >
                Apply
              </button>
            </div>
            {promoError && <p className="text-xs text-rose-400">{promoError}</p>}
            {discountAmount > 0 && (
              <p className="text-xs text-emerald-400 font-semibold">🎉 Discount applied successfully!</p>
            )}

            {/* Payment Method Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                Choose Instant Payment Method:
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'upi_qr', label: 'UPI QR Code', icon: QrCode },
                  { id: 'gpay', label: 'Google Pay', icon: Sparkles },
                  { id: 'phonepe', label: 'PhonePe', icon: Sparkles },
                  { id: 'card', label: 'Card / NetBank', icon: CreditCard },
                ].map((m) => {
                  const Icon = m.icon;
                  return (
                    <button
                      key={m.id}
                      onClick={() => {
                        sounds.playSelect();
                        setPaymentMethod(m.id as typeof paymentMethod);
                      }}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                        paymentMethod === m.id
                          ? 'bg-indigo-600/20 border-indigo-500 text-white shadow'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      <Icon className="w-5 h-5 text-indigo-400" />
                      <span className="text-xs font-bold">{m.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* UPI QR Display Simulation */}
            {paymentMethod === 'upi_qr' && (
              <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                <div className="w-24 h-24 bg-white p-2 rounded-xl flex items-center justify-center shrink-0 shadow-md">
                  <div className="w-full h-full bg-slate-900 rounded flex flex-col items-center justify-center text-[10px] text-indigo-300 font-mono">
                    <QrCode className="w-12 h-12 text-white mb-1" />
                    <span>SCAN TO PAY</span>
                  </div>
                </div>
                <div className="space-y-1 text-xs">
                  <span className="font-extrabold text-white block">UPI ID: rahul.topper@okaxis</span>
                  <p className="text-slate-400">
                    Scan via any UPI App (GPay, PhonePe, Paytm, CRED). Clicking below simulates instant webhook confirmation.
                  </p>
                </div>
              </div>
            )}

            {/* Guarantee Note */}
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Full 100% clarity refund guarantee if not completely satisfied.</span>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex items-center justify-between">
              <button
                disabled={isProcessingPayment}
                onClick={() => {
                  sounds.playTap();
                  setStep(3);
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                disabled={isProcessingPayment}
                onClick={handleConfirmAndPay}
                className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm flex items-center gap-2 cursor-pointer shadow-lg shadow-emerald-600/30 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
              >
                {isProcessingPayment ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin"></span>
                    <span>Verifying Payment...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm & Pay ₹{finalAmount}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

          </div>
        )}

        {/* ---------------- STEP 5: CONFIRMATION & RECEIPT ---------------- */}
        {step === 5 && confirmedBooking && (
          <div className="space-y-6 pt-2 text-center">
            
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto shadow-xl">
              <Check className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <span className="text-xs uppercase font-extrabold tracking-wider text-emerald-400">
                Payment Received & Slot Locked
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white">
                You're all set, {confirmedBooking.studentName.split(' ')[0]}!
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
                Rahul N has received your concept request. Your private 1-on-1 session is officially scheduled.
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/80 border border-slate-800 text-left space-y-3 text-xs">
              <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                <span className="text-slate-400">Booking Reference:</span>
                <span className="font-mono font-bold text-indigo-400">{confirmedBooking.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Topic:</span>
                <span className="font-bold text-white">{confirmedBooking.conceptTopic}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Subject:</span>
                <span className="font-bold text-slate-200">{confirmedBooking.subjectName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Scheduled Date & Time:</span>
                <span className="font-bold text-amber-300">
                  {confirmedBooking.date} at {confirmedBooking.timeSlot}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Amount Paid:</span>
                <span className="font-bold text-emerald-400">₹{confirmedBooking.amountPaid}</span>
              </div>

              {/* Meeting Link Box */}
              <div className="pt-2">
                <span className="text-[11px] font-bold text-slate-400 block mb-1">
                  Private Google Meet Link:
                </span>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-900 border border-indigo-500/30">
                  <span className="font-mono text-xs text-indigo-300 truncate flex-1">
                    {confirmedBooking.meetingLink}
                  </span>
                  <button
                    onClick={() => handleCopyMeetingLink(confirmedBooking.meetingLink)}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedLink ? 'Copied' : 'Copy'}</span>
                  </button>
                  <a
                    href={confirmedBooking.meetingLink}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Join</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Calendar Export Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={createGoogleCalendarUrl(confirmedBooking)}
                target="_blank"
                rel="noreferrer"
                className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-2 border border-slate-700 transition-colors"
              >
                <Calendar className="w-4 h-4 text-indigo-400" />
                <span>Add to Google Calendar</span>
              </a>

              <button
                onClick={() => downloadIcsFile(confirmedBooking)}
                className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-2 border border-slate-700 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-emerald-400" />
                <span>Download .ics Invite</span>
              </button>
            </div>

            {/* Final Done CTA */}
            <div className="pt-2">
              <button
                onClick={onClose}
                className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-sm cursor-pointer shadow-lg shadow-indigo-600/30"
              >
                Done • Return to Site
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
