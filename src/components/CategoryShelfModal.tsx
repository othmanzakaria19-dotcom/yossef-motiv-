import React, { useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import type { CategoryId, Product } from '../types';
import { CATEGORIES } from '../data/catalog';
import { filterProductsByCategory, formatPriceDh } from '../utils/storeLogic';
import { ProductMedia } from './StudioArt';

interface CategoryShelfModalProps {
  activeFilter: CategoryId | 'all' | 'new' | null;
  products: Product[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export const CategoryShelfModal: React.FC<CategoryShelfModalProps> = ({
  activeFilter,
  products,
  onClose,
  onSelectProduct,
  onQuickAdd,
}) => {
  useEffect(() => {
    if (!activeFilter) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeFilter, onClose]);

  if (!activeFilter) return null;

  const items = filterProductsByCategory(products, activeFilter);
  const title =
    activeFilter === 'new'
      ? 'Nouveautés 2026'
      : activeFilter === 'all'
        ? 'Tous nos produits'
        : CATEGORIES.find((c) => c.id === activeFilter)?.label ?? 'Catalogue';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/40 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[88vh] bg-[#F5F5F7] rounded-t-[28px] sm:rounded-[28px] shadow-[0_24px_64px_rgba(0,0,0,0.25)] flex flex-col overflow-hidden animate-fone-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-white px-6 py-4 border-b border-[#E6E8EC] flex items-center justify-between">
          <div>
            <h2 className="text-[20px] font-extrabold tracking-[-0.02em] text-[#0A1D37]">
              {title}
            </h2>
            <p className="text-xs text-[#667085]">
              {items.length} produit{items.length > 1 ? 's' : ''} disponible{items.length > 1 ? 's' : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Fermer ${title}`}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#0A1D37] hover:bg-[#F5F5F7] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-5">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-[22px] p-2.5 sm:p-3.5 shadow-[0_4px_16px_rgba(10,29,55,0.04)] border border-black/[0.04] flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectProduct(item);
                  }}
                  className="text-left flex-1 flex flex-col group focus-visible:outline-2 focus-visible:outline-[#FF6B00] rounded-[16px]"
                >
                  <div className={`w-full aspect-square rounded-[16px] bg-[#ECEFF3] flex items-center justify-center overflow-hidden ${item.image ? '' : 'p-3'}`}>
                    <ProductMedia
                      image={item.image}
                      art={item.art}
                      alt={item.name}
                      className={
                        item.image
                          ? 'w-full h-full object-cover group-hover:scale-105 transition-transform'
                          : 'w-full h-full object-contain group-hover:scale-105 transition-transform'
                      }
                    />
                  </div>
                  <div className="pt-3 px-1 flex-1 flex flex-col justify-between">
                    <h3 className="text-[13px] font-bold text-[#0A1D37] leading-snug line-clamp-2">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-[13px] font-semibold text-[#667085] tabular-nums">
                      {formatPriceDh(item.priceDh)}
                    </p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onQuickAdd(item)}
                  aria-label={`Ajouter ${item.name} au panier`}
                  className="mt-2.5 w-full py-2 rounded-[11px] bg-[#F5F5F7] hover:bg-[#0A1D37] hover:text-white text-[#0A1D37] text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Ajouter</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
