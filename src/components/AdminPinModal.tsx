import React, { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, Lock, X } from 'lucide-react';
import { verifyAdminPin } from '../utils/storeLogic';

interface AdminPinModalProps {
  open: boolean;
  storedPin: string;
  brandName: string;
  onClose: () => void;
  onSuccess: () => void;
}

export const AdminPinModal: React.FC<AdminPinModalProps> = ({
  open,
  storedPin,
  brandName,
  onClose,
  onSuccess,
}) => {
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setPin('');
    setError('');
    setShowPin(false);
    const t = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!verifyAdminPin(pin, storedPin)) {
      setError('Code incorrect. Réessayez.');
      return;
    }
    setError('');
    setPin('');
    onSuccess();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Accès éditeur"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm bg-white rounded-[28px] shadow-[0_24px_64px_rgba(0,0,0,0.24)] p-6 animate-fone-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-[14px] bg-[#0A1D37] text-white flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5 text-[#FF6B00]" />
            </div>
            <div>
              <h2 className="text-[18px] font-extrabold tracking-[-0.02em] text-[#0A1D37]">
                Espace Admin
              </h2>
              <p className="text-xs text-[#667085]">{brandName}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="w-8 h-8 rounded-full hover:bg-[#F5F5F7] flex items-center justify-center text-[#0A1D37]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-pin-input" className="block text-xs font-bold text-[#0A1D37] mb-1.5">
              Entrez votre code d’accès
            </label>
            <div className="relative">
              <input
                ref={inputRef}
                id="admin-pin-input"
                type={showPin ? 'text' : 'password'}
                inputMode="numeric"
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  if (error) setError('');
                }}
                placeholder="••••"
                autoComplete="off"
                className="w-full h-12 rounded-[14px] bg-[#F5F5F7] border border-[#E6E8EC] pl-4 pr-11 text-[16px] font-bold tracking-[0.25em] text-[#0A1D37] placeholder:tracking-normal placeholder:font-normal placeholder:text-[#98A2B3] outline-none focus:border-[#0A1D37]"
              />
              <button
                type="button"
                onClick={() => setShowPin((s) => !s)}
                aria-label={showPin ? 'Masquer le code' : 'Afficher le code'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full hover:bg-black/5 flex items-center justify-center text-[#667085]"
              >
                {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {error && <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-full bg-[#0A1D37] hover:bg-[#132C52] text-white text-sm font-bold transition-colors"
          >
            Déverrouiller l’éditeur
          </button>

          <p className="text-[11px] text-center text-[#667085] leading-relaxed">
            Code par défaut : <strong className="text-[#0A1D37]">1234</strong> — vous pouvez le modifier dans l’espace admin. Les modifications sont enregistrées localement dans ce navigateur.
          </p>
        </form>
      </div>
    </div>
  );
};
