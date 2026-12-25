import React from 'react';
import { Plus } from 'lucide-react';
import type { Product } from '../types';
import { formatPriceDh } from '../utils/storeLogic';
import { ProductMedia } from './StudioArt';

interface EarbudsSectionProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export const EarbudsSection: React.FC<EarbudsSectionProps> = ({
  products,
  onSelectProduct,
  onQuickAdd,
}) => {
  const earbuds = products.filter((p) => p.category === 'audio');

  return (
    <section
      id="earbuds"
      className="scroll-mt-24 sm:scroll-mt-28 mx-auto max-w-6xl px-4 sm:px-6 pt-10 sm:pt-14 pb-12 sm:pb-16"
    >
      {/* Section Header matching screenshot 5 */}
      <div className="flex flex-col items-center text-center mb-7 sm:mb-9">
        <h2 className="text-[32px] sm:text-[40px] font-extrabold tracking-[-0.02em] leading-[1.1] text-[#0A1D37]">
          EARBUDS
        </h2>
        <span
          aria-hidden="true"
          className="mt-3.5 w-16 h-[3.5px] rounded-full bg-[#FF6B00]"
        />
      </div>

      {/* 2x2 mobile / 4-col desktop product grid */}
      <div
        data-testid="earbuds-grid"
        className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5"
      >
        {earbuds.map((item) => (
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
              <div className={`w-full aspect-square rounded-[18px] bg-[#ECEFF3] overflow-hidden flex items-center justify-center relative ${item.image ? '' : 'p-3 sm:p-4'}`}>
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
                <h3 className="text-[13px] sm:text-[15px] font-bold leading-snug text-[#0A1D37]">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-[14px] sm:text-[15px] font-medium text-[#667085] tabular-nums">
                  {formatPriceDh(item.priceDh)}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onQuickAdd(item)}
              aria-label={`Ajouter ${item.name} au panier`}
              className="mt-2.5 w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-[12px] bg-[#F5F5F7] hover:bg-[#0A1D37] hover:text-white text-[#0A1D37] text-[12px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF6B00]"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={2.4} />
              <span>Ajouter</span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};
