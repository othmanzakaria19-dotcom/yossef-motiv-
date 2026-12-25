import React, { useEffect, useRef } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import type { Product } from '../types';
import { filterProductsByQuery, formatPriceDh } from '../utils/storeLogic';
import { BrandMark } from './BrandMark';
import { ProductMedia } from './StudioArt';

interface SearchModalProps {
  open: boolean;
  brandName: string;
  logoUrl: string | null;
  logoShape: 'auto' | 'rounded' | 'circle';
  query: string;
  products: Product[];
  onChangeQuery: (value: string) => void;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  brandName,
  logoUrl,
  logoShape,
  query,
  products,
  onChangeQuery,
  onClose,
  onSelectProduct,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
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

  const results = filterProductsByQuery(products, query);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Recherche de produits"
      className="fixed inset-0 z-50 flex flex-col items-center px-3 pt-12 sm:pt-16 pb-6 bg-black/35 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white rounded-[26px] shadow-[0_24px_64px_rgba(0,0,0,0.22)] p-4 sm:p-5 animate-fone-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-3.5 px-1">
          <BrandMark brandName={brandName} logoUrl={logoUrl} logoShape={logoShape} size="md" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la recherche"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#0A1D37] hover:bg-[#F5F5F7] transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={2.2} />
          </button>
        </div>

        <label htmlFor="fone-search-input" className="sr-only">
          Rechercher un produit
        </label>
        <div className="relative flex items-center">
          <input
            ref={inputRef}
            id="fone-search-input"
            type="search"
            value={query}
            onChange={(e) => onChangeQuery(e.target.value)}
            placeholder="Search"
            className="w-full h-12 sm:h-[52px] rounded-full bg-[#F5F5F7] pl-5 pr-12 text-[15px] text-[#0A1D37] placeholder:text-[#98A2B3] outline-none focus:ring-2 focus:ring-[#FF6B00]/35 transition-shadow"
          />
          <Search
            aria-hidden="true"
            className="w-5 h-5 text-[#0B1220] absolute right-4 pointer-events-none"
            strokeWidth={2}
          />
        </div>

        {/* Live results */}
        <div className="mt-4 max-h-[55vh] overflow-y-auto divide-y divide-[#F0F2F5]">
          {results.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-sm font-semibold text-[#0A1D37]">
                Aucun résultat pour « {query} »
              </p>
              <p className="mt-1 text-xs text-[#667085]">
                Essayez avec « QCY », « 17 Pro », « MagSafe » ou « GaN ».
              </p>
            </div>
          ) : (
            results.slice(0, 8).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectProduct(item);
                  onClose();
                }}
                className="w-full py-2.5 px-2 flex items-center gap-3.5 text-left rounded-[16px] hover:bg-[#F5F5F7] transition-colors group"
              >
                <div className={`w-12 h-12 rounded-[12px] bg-[#ECEFF3] shrink-0 flex items-center justify-center overflow-hidden ${item.image ? '' : 'p-1.5'}`}>
                  <ProductMedia
                    image={item.image}
                    art={item.art}
                    alt={item.name}
                    className={item.image ? 'w-full h-full object-cover' : 'w-full h-full object-contain'}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] font-bold text-[#0A1D37] truncate">
                    {item.name}
                  </p>
                  <p className="text-[12px] font-medium text-[#667085] tabular-nums">
                    {formatPriceDh(item.priceDh)}
                    {item.isNew ? ' · Nouveau' : ''}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#98A2B3] group-hover:text-[#0A1D37] group-hover:translate-x-0.5 transition-all shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
