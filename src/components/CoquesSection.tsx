import React from 'react';
import { ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';
import type { Product } from '../types';
import { SERIES_TABS } from '../data/catalog';
import { filterCasesBySeries, formatPriceDh } from '../utils/storeLogic';
import { ProductMedia } from './StudioArt';

interface CoquesSectionProps {
  products: Product[];
  selectedSeries: '17' | '16' | '15';
  onSelectSeries: (series: '17' | '16' | '15') => void;
  onSelectProduct: (product: Product) => void;
  onViewAllCases: () => void;
}

export const CoquesSection: React.FC<CoquesSectionProps> = ({
  products,
  selectedSeries,
  onSelectSeries,
  onSelectProduct,
  onViewAllCases,
}) => {
  const featured = products.find((p) => p.isFeatured);
  const seriesCases = filterCasesBySeries(products, selectedSeries);

  return (
    <section
      id="coques"
      className="scroll-mt-24 sm:scroll-mt-28 mx-auto max-w-6xl px-4 sm:px-6 pt-12 sm:pt-16 pb-6 sm:pb-10"
    >
      {/* Section Header matching screenshot 2 & 7 */}
      <div className="flex flex-col items-center text-center mb-7 sm:mb-9">
        <p className="text-[12px] font-medium tracking-[0.12em] uppercase text-[#475467] mb-2">
          COLLECTION 2026
        </p>
        <h2 className="text-[32px] sm:text-[40px] tracking-[-0.03em] leading-[1.1] text-[#0A1D37]">
          <span className="font-normal">Coques </span>
          <span className="font-extrabold">iPhone</span>
        </h2>
        <span
          aria-hidden="true"
          className="mt-4 w-11 h-[3px] rounded-full bg-[#FF6B00]"
        />
      </div>

      {/* Featured Card: iPhone 18 Series */}
      {featured && (
        <button
          type="button"
          onClick={() => onSelectProduct(featured)}
          className="w-full text-left bg-white rounded-[26px] p-3.5 sm:p-5 shadow-[0_6px_24px_rgba(10,29,55,0.04)] hover:shadow-[0_12px_32px_rgba(10,29,55,0.08)] border border-black/[0.04] transition-all duration-200 hover:-translate-y-0.5 flex items-center gap-4 sm:gap-7 group focus-visible:outline-2 focus-visible:outline-[#FF6B00]"
        >
          <div className="w-[104px] h-[104px] sm:w-[152px] sm:h-[152px] rounded-[20px] bg-[#ECEFF3] shrink-0 overflow-hidden flex items-center justify-center">
            <ProductMedia
              image={featured.image}
              art={featured.art}
              alt={featured.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.06em] uppercase text-[#0A1D37] mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[#FF6B00] shrink-0" aria-hidden="true" />
              <span>NEW</span>
            </div>
            <h3 className="text-[20px] sm:text-[26px] font-extrabold tracking-[-0.025em] text-[#0A1D37] truncate">
              {featured.name}
            </h3>
            <p className="mt-1 text-[12px] sm:text-[14px] text-[#667085] flex flex-wrap items-center gap-x-2">
              <span>18 Pro Max</span>
              <span aria-hidden="true" className="text-[#CBD5E1]">|</span>
              <span>18 Pro</span>
              <span aria-hidden="true" className="text-[#CBD5E1]">|</span>
              <span>Duo</span>
            </p>
            <p className="mt-2 hidden sm:block text-sm font-semibold text-[#0A1D37] tabular-nums">
              À partir de {formatPriceDh(featured.priceDh)}
            </p>
          </div>

          <span className="pr-1.5 sm:pr-4 text-[#0A1D37]/60 group-hover:text-[#0A1D37] group-hover:translate-x-1 transition-all shrink-0">
            <ChevronRight className="w-6 h-6" strokeWidth={1.8} />
          </span>
        </button>
      )}

      {/* Filter Bar matching screenshot 7 */}
      <div className="mt-4 sm:mt-5 bg-white rounded-[20px] p-2 sm:p-2.5 shadow-[0_4px_16px_rgba(10,29,55,0.03)] border border-black/[0.04] flex items-center justify-between gap-2 overflow-x-auto">
        <div
          role="tablist"
          aria-label="Filtrer par série d'iPhone"
          className="flex items-center gap-1 sm:gap-2"
        >
          {SERIES_TABS.map((tab) => {
            const active = selectedSeries === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectSeries(tab.id)}
                className={`px-3.5 sm:px-5 py-2.5 rounded-[14px] text-[13px] sm:text-[14px] font-bold tracking-[-0.01em] whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#FF6B00] ${
                  active
                    ? 'bg-[#FF6B00] text-white shadow-[0_4px_12px_rgba(255,107,0,0.28)]'
                    : 'bg-transparent text-[#0A1D37] hover:bg-[#F5F5F7]'
                }`}
              >
                <span className="tabular-nums">{tab.num}</span>{' '}
                <span className={`text-[10px] sm:text-[11px] font-semibold tracking-[0.04em] ${active ? 'text-white/90' : 'text-[#475467]'}`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onViewAllCases}
          className="inline-flex items-center gap-2.5 pl-3 pr-1.5 py-1.5 text-[13px] sm:text-[14px] font-semibold text-[#0A1D37] hover:text-[#FF6B00] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Tout voir</span>
          <span className="w-7 h-7 rounded-[9px] bg-[#0A0A0C] text-white flex items-center justify-center">
            <ArrowUpRight className="w-4 h-4" strokeWidth={2.2} />
          </span>
        </button>
      </div>

      {/* Model Cards Grid (2 col mobile / 4 col desktop) */}
      <div
        data-testid="cases-grid"
        className="mt-4 sm:mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5"
      >
        {seriesCases.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectProduct(item)}
            className="text-left bg-white rounded-[24px] p-2.5 sm:p-3.5 shadow-[0_4px_18px_rgba(10,29,55,0.04)] hover:shadow-[0_12px_28px_rgba(10,29,55,0.08)] border border-black/[0.04] transition-all duration-200 hover:-translate-y-0.5 flex flex-col group focus-visible:outline-2 focus-visible:outline-[#FF6B00]"
          >
            <div className={`w-full aspect-square rounded-[18px] bg-[#ECEFF3] overflow-hidden flex items-center justify-center ${item.image ? '' : 'p-3 sm:p-5'}`}>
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

            <div className="pt-3.5 pb-1.5 px-1 flex items-center justify-center gap-2.5">
              <span className="text-[13px] sm:text-[15px] font-extrabold tracking-[0.01em] text-[#0A1D37] whitespace-nowrap truncate">
                {item.shortLabel ?? item.name}
              </span>
              <span
                aria-hidden="true"
                className="w-6 h-6 rounded-full bg-[#0A0A0C] text-white flex items-center justify-center shrink-0 group-hover:bg-[#FF6B00] transition-colors"
              >
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.4} />
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
