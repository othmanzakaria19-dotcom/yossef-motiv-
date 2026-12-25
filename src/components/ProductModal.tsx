import React, { useEffect, useState } from 'react';
import { Check, ShoppingCart, X } from 'lucide-react';
import type { Product } from '../types';
import { formatPriceDh, formatWhatsAppUrl } from '../utils/storeLogic';
import { WhatsAppIcon } from './BrandMark';
import { ProductMedia } from './StudioArt';

interface ProductModalProps {
  product: Product | null;
  brandName: string;
  whatsappNumber: string;
  onClose: () => void;
  onAddToCart: (product: Product, option: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  brandName,
  whatsappNumber,
  onClose,
  onAddToCart,
}) => {
  const [selectedOption, setSelectedOption] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedOption(product.options[0] ?? 'Standard');
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const whatsappUrl = formatWhatsAppUrl(
    whatsappNumber,
    `Bonjour ${brandName}, je souhaite commander : ${product.name} (${selectedOption}) — ${formatPriceDh(product.priceDh)}.`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-[28px] shadow-[0_24px_64px_rgba(0,0,0,0.22)] overflow-hidden grid grid-cols-1 md:grid-cols-2 animate-fone-modal max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`bg-[#ECEFF3] flex items-center justify-center relative aspect-square md:aspect-auto overflow-hidden ${product.image ? '' : 'p-6 sm:p-8'}`}>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fiche produit"
            className="md:hidden absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center text-[#0A1D37]"
          >
            <X className="w-4 h-4" />
          </button>
          <ProductMedia
            image={product.image}
            art={product.art}
            alt={product.name}
            className={
              product.image
                ? 'w-full h-full object-cover'
                : 'w-full max-w-[260px] h-auto max-h-[260px] object-contain'
            }
          />
        </div>

        <div className="p-6 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex items-start justify-between gap-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#FF6B00]">
                {product.isNew ? 'Nouveauté' : 'En stock'}
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer la fiche produit"
                className="hidden md:flex w-8 h-8 rounded-full hover:bg-[#F5F5F7] items-center justify-center text-[#0A1D37] shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3 className="mt-1 text-[21px] font-extrabold tracking-[-0.02em] leading-tight text-[#0A1D37]">
              {product.name}
            </h3>
            <p className="mt-1.5 text-[20px] font-extrabold text-[#0A1D37] tabular-nums">
              {formatPriceDh(product.priceDh)}
            </p>
            <p className="mt-3 text-[13.5px] leading-relaxed text-[#475467]">
              {product.description}
            </p>

            {/* Variant / Option buttons */}
            {product.options.length > 0 && (
              <div className="mt-4">
                <p className="text-[12px] font-bold text-[#0A1D37] mb-2">
                  Version / Finition
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.options.map((opt) => {
                    const active = opt === selectedOption;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSelectedOption(opt)}
                        className={`px-3.5 py-2 rounded-[12px] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-[#0A1D37] text-white'
                            : 'bg-[#F5F5F7] text-[#0A1D37] hover:bg-[#E8EAEE]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Key specs */}
            <ul className="mt-4 space-y-1.5">
              {product.specs.map((spec) => (
                <li key={spec} className="flex items-center gap-2 text-xs text-[#475467]">
                  <Check className="w-3.5 h-3.5 text-[#FF6B00] shrink-0" strokeWidth={2.6} />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 space-y-2.5">
            <button
              type="button"
              onClick={() => {
                onAddToCart(product, selectedOption);
                onClose();
              }}
              className="w-full py-3.5 rounded-full bg-[#FF6B00] hover:bg-[#E85E00] text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Ajouter au panier · {formatPriceDh(product.priceDh)}</span>
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3 rounded-full border border-[#E6E8EC] hover:border-[#0A1D37] text-[#0A1D37] text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Commander via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
