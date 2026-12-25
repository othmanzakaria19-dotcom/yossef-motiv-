import React, { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import type { CategoryId, Product } from '../types';
import { CATEGORIES } from '../data/catalog';
import { filterAccessoryProducts, formatPriceDh } from '../utils/storeLogic';
import { ProductMedia } from './StudioArt';

interface AccessoriesSectionProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export const AccessoriesSection: React.FC<AccessoriesSectionProps> = ({
  products,
  onSelectProduct,
  onQuickAdd,
}) => {
  const [selectedCat, setSelectedCat] = useState<CategoryId | 'all'>('all');
  const accessories = useMemo(() => filterAccessoryProducts(products), [products]);

  const availableCategories = useMemo(() => {
    const ids = new Set(accessories.map((p) => p.category));
    return CATEGORIES.filter((c) => ids.has(c.id));
  }, [accessories]);

  const visibleItems = useMemo(() => {
    if (selectedCat === 'all') return accessories;
    return accessories.filter((p) => p.category === selectedCat);
  }, [accessories, selectedCat]);

  if (accessories.length === 0) return null;

  return (
    <section
      id="accessoires"
      className="scroll-mt-24 sm:scroll-mt-28 mx-auto max-w-6xl px-4 sm:px-6 pt-6 sm:pt-8 pb-12 sm:pb-16"
    >
      <div className="flex flex-col items-center text-center mb-6 sm:mb-8">
        <p className="text-[12px] font-medium tracking-[0.12em] uppercase text-[#475467] mb-2">
          SÉLECTION
        </p>
        <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-[-0.02em] leading-[1.1] text-[#0A1D37]">
          ACCESSOIRES
        </h2>
        <span
          aria-hidden="true"
          className="mt-3.5 w-14 h-[3px] rounded-full bg-[#FF6B00]"
        />
      </div>

      {availableCategories.length > 1 && (
        <div className="mb-5 flex items-center justify-center flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCat('all')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
              selectedCat === 'all'
                ? 'bg-[#0A1D37] text-white'
                : 'bg-white text-[#475467] border border-black/[0.06] hover:text-[#0A1D37]'
            }`}
          >
            Tout ({accessories.length})
          </button>
          {availableCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCat(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                selectedCat === cat.id
                  ? 'bg-[#FF6B00] text-white'
                  : 'bg-white text-[#475467] border border-black/[0.06] hover:text-[#0A1D37]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      )}

      <div
        data-testid="accessories-grid"
        className={`grid grid-cols-2 gap-3.5 sm:gap-5 ${
          visibleItems.length === 5
            ? 'sm:grid-cols-3 lg:grid-cols-5'
            : visibleItems.length === 3
              ? 'sm:grid-cols-3'
              : 'lg:grid-cols-4'
        }`}
      >
        {visibleItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-[24px] p-2.5 sm:p-3.5 shadow-[0_4px_18px_rgba(10,29,55,0.04)] hover:shadow-[0_12px_28px_rgba(10,29,55,0.08)] border border-black/[0.04] transition-all duration-200 hover:-translate-y-0.5 flex flex-col group"
          >
            <button
              type="button"
              onClick={() => onSelectProduct(item)}
              aria-label={`Voir ${item.name} à ${formatPriceDh(item.priceDh)}`}
              className="text-left flex flex-col flex-1 focus-visible:outline-2 focus-visible:outline-[#FF6B00] rounded-[18px]"
            >
              <div
                className={`w-full aspect-square rounded-[18px] bg-[#ECEFF3] overflow-hidden flex items-center justify-center relative ${
                  item.image ? '' : 'p-4 sm:p-6'
                }`}
              >
                {item.isNew && (
                  <span className="absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/95 text-[10px] font-bold text-[#0A1D37] shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00]" aria-hidden="true" />
                    NEW
                  </span>
                )}
                {!item.inStock && (
                  <span className="absolute bottom-2.5 left-2.5 right-2.5 z-10 text-center py-1 rounded-full bg-[#0A1D37]/85 text-[10px] font-bold text-white">
                    Rupture
                  </span>
                )}
                <ProductMedia
                  image={item.image}
                  art={item.art}
                  alt={item.name}
                  className={
                    item.image
                      ? 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-300'
                      : 'w-full h-full object-contain group-hover:scale-105 transition-transform duration-300'
                  }
                />
              </div>

              <div className="pt-3.5 pb-1 px-1.5 text-center flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-[13px] sm:text-[15px] font-bold leading-snug text-[#0A1D37]">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-[11px] sm:text-[12px] text-[#667085] line-clamp-2">
                    {item.description}
                  </p>
                </div>
                <p className="mt-2 text-[14px] sm:text-[15px] font-semibold text-[#0A1D37] tabular-nums">
                  {formatPriceDh(item.priceDh)}
                </p>
              </div>
            </button>

            <button
              type="button"
              disabled={!item.inStock}
              onClick={() => onQuickAdd(item)}
              aria-label={`Ajouter ${item.name} au panier`}
              className="mt-2.5 w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-[12px] bg-[#F5F5F7] hover:bg-[#0A1D37] hover:text-white disabled:opacity-45 disabled:hover:bg-[#F5F5F7] disabled:hover:text-[#0A1D37] text-[#0A1D37] text-[12px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF6B00]"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={2.4} />
              <span>{item.inStock ? 'Ajouter' : 'Indisponible'}</span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};
