import React, { useEffect } from 'react';
import { Clock, MapPin, Phone, X } from 'lucide-react';
import type { StoreLocation } from '../types';

interface StoresModalProps {
  open: boolean;
  brandName: string;
  stores: StoreLocation[];
  onClose: () => void;
}

export const StoresModal: React.FC<StoresModalProps> = ({
  open,
  brandName,
  stores,
  onClose,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const citiesLabel = stores.map((s) => s.city).join(' · ');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Nos magasins ${brandName}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-[28px] shadow-[0_24px_64px_rgba(0,0,0,0.22)] p-6 animate-fone-modal max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-[22px] font-extrabold tracking-[-0.02em] text-[#0A1D37]">
              Nos magasins
            </h2>
            <p className="text-xs text-[#667085]">{citiesLabel}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre des magasins"
            className="w-9 h-9 rounded-full hover:bg-[#F5F5F7] flex items-center justify-center text-[#0A1D37]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          {stores.map((store) => (
            <div
              key={store.id}
              className="rounded-[20px] bg-[#F5F5F7] p-4 space-y-2.5 border border-black/[0.03]"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-[17px] font-extrabold text-[#0A1D37]">
                  {brandName} {store.city}
                </h3>
                <span className="text-xs font-semibold text-[#FF6B00]">
                  {store.district}
                </span>
              </div>

              <div className="flex items-start gap-2.5 text-sm text-[#475467]">
                <MapPin className="w-4 h-4 text-[#0A1D37] shrink-0 mt-0.5" />
                <span>{store.address}</span>
              </div>

              <div className="flex items-center gap-2.5 text-xs text-[#667085]">
                <Clock className="w-4 h-4 text-[#0A1D37] shrink-0" />
                <span>{store.hours}</span>
              </div>

              <div className="pt-1">
                <a
                  href={`tel:${store.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#0A1D37] hover:text-[#FF6B00] transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{store.phone}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
