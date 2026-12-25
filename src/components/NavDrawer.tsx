import React, { useEffect } from 'react';
import { ChevronRight, Lock, Search, ShoppingCart, Sparkles, X } from 'lucide-react';
import type { CategoryId } from '../types';
import { CATEGORIES } from '../data/catalog';
import { BrandMark } from './BrandMark';
import { ProductMedia } from './StudioArt';

interface NavDrawerProps {
  open: boolean;
  brandName: string;
  logoUrl: string | null;
  logoShape: 'auto' | 'rounded' | 'circle';
  cartCount: number;
  onClose: () => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onSelectCategory: (categoryId: CategoryId) => void;
  onOpenBio: () => void;
  onOpenAdmin: () => void;
}

export const NavDrawer: React.FC<NavDrawerProps> = ({
  open,
  brandName,
  logoUrl,
  logoShape,
  cartCount,
  onClose,
  onOpenSearch,
  onOpenCart,
  onSelectCategory,
  onOpenBio,
  onOpenAdmin,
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Menu des catégories"
      className="fixed inset-0 z-50 flex justify-center sm:justify-end p-3 sm:p-4 bg-black/35 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[440px] h-full max-h-[92vh] sm:max-h-full bg-[#F5F5F7] rounded-[28px] shadow-[0_24px_64px_rgba(0,0,0,0.24)] flex flex-col overflow-hidden animate-fone-drawer"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar matching design */}
        <div className="bg-[#F5F5F7] px-5 pt-4 pb-3 flex items-center justify-between gap-2">
          <BrandMark brandName={brandName} logoUrl={logoUrl} logoShape={logoShape} size="sm" />

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenSearch();
              }}
              aria-label="Ouvrir la recherche"
              className="w-10 h-10 rounded-full flex items-center justify-center text-[#0B1220] hover:bg-black/5 transition-colors"
            >
              <Search className="w-[21px] h-[21px]" strokeWidth={1.9} />
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenCart();
              }}
              aria-label={`Ouvrir le panier (${cartCount})`}
              className="relative w-10 h-10 rounded-full flex items-center justify-center text-[#0B1220] hover:bg-black/5 transition-colors"
            >
              <ShoppingCart className="w-[21px] h-[21px]" strokeWidth={1.9} />
              <span className="absolute top-0.5 right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#FF6B00] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer le menu"
              className="w-10 h-10 rounded-full flex items-center justify-center text-[#0B1220] hover:bg-black/5 transition-colors"
            >
              <X className="w-[22px] h-[22px]" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* 7 Category cards matching screenshot 3 */}
        <nav aria-label="Catégories" className="flex-1 overflow-y-auto px-4 pb-5 pt-2 flex flex-col gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                onSelectCategory(cat.id);
                onClose();
              }}
              className="w-full bg-white rounded-[20px] p-2.5 pr-4 shadow-[0_3px_12px_rgba(10,29,55,0.03)] hover:shadow-[0_8px_20px_rgba(10,29,55,0.07)] border border-black/[0.03] flex items-center gap-4 text-left transition-all duration-150 hover:-translate-y-0.5 group focus-visible:outline-2 focus-visible:outline-[#FF6B00]"
            >
              <div className={`w-[58px] h-[58px] rounded-[14px] bg-[#ECEFF3] shrink-0 overflow-hidden flex items-center justify-center ${cat.image ? '' : 'p-1.5'}`}>
                <ProductMedia
                  image={cat.image}
                  art={cat.art}
                  alt={cat.label}
                  className={
                    cat.image
                      ? 'w-full h-full object-cover group-hover:scale-105 transition-transform'
                      : 'w-full h-full object-contain group-hover:scale-105 transition-transform'
                  }
                />
              </div>

              <span className="flex-1 text-[16px] font-bold tracking-[-0.015em] text-[#0A1D37]">
                {cat.label}
              </span>

              <ChevronRight
                className="w-5 h-5 text-[#98A2B3] group-hover:text-[#0A1D37] group-hover:translate-x-0.5 transition-all shrink-0"
                strokeWidth={2}
              />
            </button>
          ))}

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenBio();
            }}
            className="mt-2 w-full bg-[#0A1D37] text-white rounded-[20px] px-4 py-3.5 flex items-center justify-between text-left hover:bg-[#132C52] transition-colors"
          >
            <span className="flex items-center gap-2.5 text-sm font-semibold">
              <Sparkles className="w-4 h-4 text-[#FF6B00]" />
              <span>Page Link in Bio</span>
            </span>
            <ChevronRight className="w-4 h-4 text-white/70" />
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAdmin();
            }}
            className="w-full bg-white text-[#0A1D37] border border-black/[0.06] rounded-[20px] px-4 py-3 flex items-center justify-between text-left hover:bg-[#ECEFF3] transition-colors"
          >
            <span className="flex items-center gap-2.5 text-xs font-bold">
              <Lock className="w-4 h-4 text-[#FF6B00]" />
              <span>Espace Admin (Modifier le site)</span>
            </span>
            <ChevronRight className="w-4 h-4 text-[#98A2B3]" />
          </button>
        </nav>
      </div>
    </div>
  );
};
