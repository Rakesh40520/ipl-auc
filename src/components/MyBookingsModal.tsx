import React, { useState } from 'react';
import { X, Calendar, Clock, Video, Copy, Check, ExternalLink, Download, Trash2, ArrowRight } from 'lucide-react';
import { Booking } from '../types';
import { sounds } from '../utils/audio';
import { createGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';
import { deleteBooking } from '../utils/storage';

interface MyBookingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: Booking[];
  onBookingsUpdated: (updated: Booking[]) => void;
  onNewBookingClick: () => void;
}

export const MyBookingsModal: React.FC<MyBookingsModalProps> = ({
  isOpen,
  onClose,
  bookings,
  onBookingsUpdated,
  onNewBookingClick
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopyLink = (id: string, link: string) => {
    sounds.playTap();
    navigator.clipboard.writeText(link);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDelete = (id: string) => {
    sounds.playTap();
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      const updated = deleteBooking(id);
      onBookingsUpdated(updated);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl glass-panel rounded-3xl border border-slate-700/80 shadow-2xl p-6 sm:p-8 z-10 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-5 border-b border-slate-800">
          <div>
            <span className="text-[11px] uppercase font-bold tracking-wider text-indigo-400 block">
              Student Dashboard
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              My Booked Concept Sessions ({bookings.length})
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Bookings List */}
        <div className="pt-6 space-y-4">
          {bookings.length === 0 ? (
            <div className="text-center py-16 bg-slate-900/50 rounded-2xl border border-slate-800 space-y-3">
              <Calendar className="w-12 h-12 text-slate-500 mx-auto" />
              <h4 className="text-lg font-bold text-white">No active bookings found</h4>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                You haven't scheduled any 1-on-1 concept sessions yet. Book a session with Rahul N to get your doubts solved!
              </p>
              <button
                onClick={() => {
                  sounds.playTap();
                  onClose();
                  onNewBookingClick();
                }}
                className="mt-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs cursor-pointer shadow-md"
              >
                Book a Session Now
              </button>
            </div>
          ) : (
            bookings.map((b) => (
              <article
                key={b.id}
                className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800/90 hover:border-indigo-500/30 transition-all space-y-3.5"
              >
                {/* Reference ID & Status */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                      {b.id}
                    </span>
                    <span className="text-xs font-semibold text-slate-300">
                      {b.subjectName}
                    </span>
                  </div>

                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    Paid • Confirmed
                  </span>
                </div>

                {/* Concept Topic */}
                <div>
                  <h4 className="text-base font-bold text-white">
                    {b.conceptTopic}
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Student: {b.studentName} ({b.college}) • {b.tierName} ({b.durationMinutes} mins)
                  </p>
                </div>

                {/* Date & Time Slot */}
                <div className="flex items-center gap-4 text-xs font-semibold text-amber-300 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800/80">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{b.date}</span>
                  </div>
                  <span className="text-slate-600">•</span>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{b.timeSlot}</span>
                  </div>
                </div>

                {/* Meeting Link Bar */}
                <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-900 border border-slate-800">
                  <Video className="w-4 h-4 text-indigo-400 shrink-0 ml-1" />
                  <span className="font-mono text-xs text-indigo-300 truncate flex-1">
                    {b.meetingLink}
                  </span>
                  
                  <button
                    onClick={() => handleCopyLink(b.id, b.meetingLink)}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    {copiedId === b.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === b.id ? 'Copied' : 'Copy'}</span>
                  </button>

                  <a
                    href={b.meetingLink}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0 shadow-sm"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Join Call</span>
                  </a>
                </div>

                {/* Card Actions: Calendar & Cancel */}
                <div className="pt-2 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <a
                      href={createGoogleCalendarUrl(b)}
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-400 hover:text-indigo-300 transition-colors flex items-center gap-1"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Google Calendar</span>
                    </a>

                    <button
                      onClick={() => downloadIcsFile(b)}
                      className="text-slate-400 hover:text-emerald-300 transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>.ics file</span>
                    </button>
                  </div>

                  <button
                    onClick={() => handleDelete(b.id)}
                    className="text-slate-500 hover:text-rose-400 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Cancel</span>
                  </button>
                </div>

              </article>
            ))
          )}
        </div>

        {/* Footer Actions */}
        <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs cursor-pointer"
          >
            Close
          </button>

          <button
            onClick={() => {
              sounds.playTap();
              onClose();
              onNewBookingClick();
            }}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-md shadow-indigo-600/30"
          >
            <span>Book Another Session</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
