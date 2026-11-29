import React, { useState } from 'react';
import { Lock, KeyRound, ShieldCheck, AlertCircle, X } from 'lucide-react';
import { verifyAdminPassword } from '../utils/storage';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passcode.trim()) {
      setError(true);
      setErrorMessage('Please enter the admin passcode');
      return;
    }

    if (verifyAdminPassword(passcode)) {
      setError(false);
      setPasscode('');
      onSuccess();
    } else {
      setError(true);
      setErrorMessage('Incorrect passcode. Access restricted to authorized admins.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-sm rounded-3xl party-glass border-2 border-amber-400/50 p-6 shadow-[0_0_50px_rgba(245,158,11,0.25)] text-center space-y-5">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Lock Icon Header */}
        <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-600 flex items-center justify-center text-slate-950 shadow-lg shadow-amber-500/40">
          <Lock className="w-7 h-7" />
        </div>

        <div className="space-y-1.5">
          <h3 className="text-xl font-black text-white font-display tracking-tight flex items-center justify-center gap-1.5">
            Admin Auth Required
          </h3>
          <p className="text-xs text-slate-300">
            Enter the hardcoded passcode to upload new celebration video media.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="relative">
            <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              value={passcode}
              onChange={(e) => {
                setPasscode(e.target.value);
                if (error) setError(false);
              }}
              placeholder="Enter passcode (e.g. rahul)"
              autoFocus
              className={`w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/90 border text-white text-sm font-medium focus:outline-none transition-colors ${
                error
                  ? 'border-rose-500 text-rose-200 focus:border-rose-400'
                  : 'border-slate-700 focus:border-amber-400'
              }`}
            />
          </div>

          {error && (
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-rose-400 text-left px-1 animate-shake">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs shadow-md shadow-amber-500/30 transition-transform active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Authorize</span>
            </button>
          </div>
        </form>

        <p className="text-[10px] text-slate-500">
          Hardcoded passcode protected • Only authorized admins can upload
        </p>

      </div>
    </div>
  );
};
