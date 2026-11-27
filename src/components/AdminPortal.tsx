import React, { useState } from 'react';
import { X, DollarSign, Calendar, Users, Star, CheckCircle, Video, MessageSquare, Clock, Filter, Sparkles, ExternalLink } from 'lucide-react';
import { Booking } from '../types';
import { sounds } from '../utils/audio';
import { updateBookingStatus } from '../utils/storage';

interface AdminPortalProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: Booking[];
  onBookingsUpdated: (updated: Booking[]) => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({
  isOpen,
  onClose,
  bookings,
  onBookingsUpdated
}) => {
  const [filterStatus, setFilterStatus] = useState<'all' | 'paid' | 'completed'>('all');

  if (!isOpen) return null;

  // Compute live financial & mentoring metrics
  const totalRevenue = bookings.reduce((sum, b) => sum + (b.amountPaid || 0), 0);
  const totalMinutes = bookings.reduce((sum, b) => sum + (b.durationMinutes || 0), 0);
  const totalHours = (totalMinutes / 60).toFixed(1);

  const filtered = bookings.filter((b) => {
    if (filterStatus === 'all') return true;
    return b.paymentStatus === filterStatus;
  });

  const handleToggleComplete = (id: string, currentStatus: Booking['paymentStatus']) => {
    sounds.playTap();
    const nextStatus = currentStatus === 'completed' ? 'paid' : 'completed';
    const updated = updateBookingStatus(id, nextStatus);
    onBookingsUpdated(updated);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/85 backdrop-blur-md transition-opacity"
      />

      {/* Admin Window */}
      <div className="relative w-full max-w-4xl glass-panel rounded-3xl border border-slate-700/80 shadow-2xl p-6 sm:p-8 z-10 max-h-[92vh] overflow-y-auto space-y-6">
        
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-600 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-amber-500/20">
              <Sparkles className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl sm:text-2xl font-black text-white">Rahul's Topper Control Hub</h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">
                  Host Live
                </span>
              </div>
              <p className="text-xs text-slate-400">Manage student sessions, incoming payments, and slot schedules</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Financial Metrics Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Total Revenue</span>
              <DollarSign className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-black text-emerald-400">
              ₹{totalRevenue.toLocaleString('en-IN')}
            </div>
            <span className="text-[10px] text-slate-500">From peer concept sessions</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Total Sessions</span>
              <Calendar className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="text-2xl font-black text-white">
              {bookings.length}
            </div>
            <span className="text-[10px] text-slate-500">Student bookings logged</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Time Mentored</span>
              <Clock className="w-4 h-4 text-violet-400" />
            </div>
            <div className="text-2xl font-black text-white">
              {totalHours} hrs
            </div>
            <span className="text-[10px] text-slate-500">{totalMinutes} total teaching mins</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Topper Rating</span>
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            </div>
            <div className="text-2xl font-black text-amber-300">
              4.99 / 5.0
            </div>
            <span className="text-[10px] text-slate-500">142 verified student ratings</span>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2">
            {(['all', 'paid', 'completed'] as const).map((st) => (
              <button
                key={st}
                onClick={() => {
                  sounds.playTap();
                  setFilterStatus(st);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all cursor-pointer ${
                  filterStatus === st
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {st} ({st === 'all' ? bookings.length : bookings.filter(b => b.paymentStatus === st).length})
              </button>
            ))}
          </div>

          <span className="text-xs text-slate-500 hidden sm:inline">
            Showing all student appointments synced in real-time
          </span>
        </div>

        {/* Sessions Queue Table */}
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-sm">
              No sessions in this filter.
            </div>
          ) : (
            filtered.map((b) => (
              <div
                key={b.id}
                className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs"
              >
                {/* Student & Concept Info */}
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20 text-[11px]">
                      {b.id}
                    </span>
                    <strong className="text-white text-sm">{b.studentName}</strong>
                    <span className="text-slate-400">({b.college})</span>
                    <span className="text-[11px] text-amber-300 font-bold ml-auto md:ml-0">
                      ₹{b.amountPaid} Paid
                    </span>
                  </div>

                  <p className="text-slate-300 font-semibold">
                    <span className="text-indigo-400 mr-1.5">[{b.subjectName}]</span>
                    {b.conceptTopic}
                  </p>

                  <div className="flex items-center gap-3 text-slate-400 text-[11px]">
                    <span>📅 {b.date} at {b.timeSlot} ({b.durationMinutes} mins)</span>
                    <span>•</span>
                    <span>✉️ {b.email}</span>
                    <span>•</span>
                    <span>📱 {b.whatsapp}</span>
                  </div>

                  {b.additionalNotes && (
                    <p className="text-slate-400 text-[11px] italic bg-slate-900/60 p-2 rounded-lg border border-slate-800 mt-1">
                      Student Note: "{b.additionalNotes}"
                    </p>
                  )}
                </div>

                {/* Actions: Join Call, WhatsApp, Mark Completed */}
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={b.meetingLink}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold flex items-center gap-1.5 shadow-sm transition-colors"
                  >
                    <Video className="w-3.5 h-3.5" />
                    <span>Start Meet</span>
                  </a>

                  <a
                    href={`https://wa.me/${b.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hi ${b.studentName}! This is Rahul N. Ready for our ${b.subjectName} session at ${b.timeSlot}? Meet link: ${b.meetingLink}`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 px-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>

                  <button
                    onClick={() => handleToggleComplete(b.id, b.paymentStatus)}
                    className={`p-2 px-3 rounded-xl font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                      b.paymentStatus === 'completed'
                        ? 'bg-slate-800 text-slate-400 hover:text-white'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm'
                    }`}
                  >
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>{b.paymentStatus === 'completed' ? 'Completed' : 'Mark Done'}</span>
                  </button>
                </div>

              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Authenticated as Topper Rahul N (Host Session ID: TOPPER_RAHUL_994)
          </span>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs cursor-pointer"
          >
            Close Dashboard
          </button>
        </div>

      </div>
    </div>
  );
};
