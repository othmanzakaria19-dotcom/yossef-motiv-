import React from 'react';
import { Menu, Search, ShoppingCart } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface FloatingHeaderProps {
  brandName: string;
  logoUrl: string | null;
  logoShape: 'auto' | 'rounded' | 'circle';
  cartCount: number;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onOpenMenu: () => void;
  onGoHome: () => void;
  onOpenBio: () => void;
  onOpenStores: () => void;
  onJumpToSection: (sectionId: string) => void;
}

export const FloatingHeader: React.FC<FloatingHeaderProps> = ({
  brandName,
  logoUrl,
  logoShape,
  cartCount,
  onOpenSearch,
  onOpenCart,
  onOpenMenu,
  onGoHome,
  onOpenBio,
  onOpenStores,
  onJumpToSection,
}) => {
  return (
    <div className="sticky top-0 z-30 w-full px-3 pt-2.5 pb-1.5 sm:px-6 pointer-events-none">
      <header className="pointer-events-auto mx-auto max-w-6xl bg-white/95 backdrop-blur-md rounded-[22px] shadow-[0_8px_28px_rgba(10,29,55,0.08)] border border-black/[0.04] h-14 sm:h-16 px-3.5 sm:px-6 flex items-center justify-between gap-2 sm:gap-8">
        <button
          type="button"
          onClick={onGoHome}
          aria-label={`Accueil ${brandName}`}
          className="flex items-center whitespace-nowrap shrink-0 max-w-[55vw] sm:max-w-none overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B00] rounded-lg"
        >
          <BrandMark brandName={brandName} logoUrl={logoUrl} logoShape={logoShape} size="md" />
        </button>

        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#0A1D37]/80"
        >
          <button
            type="button"
            onClick={() => onJumpToSection('coques')}
            className="whitespace-nowrap shrink-0 hover:text-[#0A1D37] transition-colors py-1"
          >
            Coques
          </button>
          <button
            type="button"
            onClick={() => onJumpToSection('earbuds')}
            className="whitespace-nowrap shrink-0 hover:text-[#0A1D37] transition-colors py-1"
          >
            Audio
          </button>
          <button
            type="button"
            onClick={onOpenStores}
            className="whitespace-nowrap shrink-0 hover:text-[#0A1D37] transition-colors py-1"
          >
            Nos magasins
          </button>
          <button
            type="button"
            onClick={onOpenBio}
            className="whitespace-nowrap shrink-0 hover:text-[#FF6B00] transition-colors py-1"
          >
            Link in Bio
          </button>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Rechercher un produit"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#0B1220] hover:bg-[#F5F5F7] transition-colors focus-visible:outline-2 focus-visible:outline-[#FF6B00]"
          >
            <Search className="w-[21px] h-[21px]" strokeWidth={1.9} />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Ouvrir le panier (${cartCount} article${cartCount > 1 ? 's' : ''})`}
            className="relative w-10 h-10 rounded-full flex items-center justify-center text-[#0B1220] hover:bg-[#F5F5F7] transition-colors focus-visible:outline-2 focus-visible:outline-[#FF6B00]"
          >
            <ShoppingCart className="w-[21px] h-[21px]" strokeWidth={1.9} />
            <span
              data-testid="cart-badge"
              className="absolute top-0.5 right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#FF6B00] text-white text-[10px] font-bold leading-none flex items-center justify-center tabular-nums"
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Ouvrir le menu des catégories"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#0B1220] hover:bg-[#F5F5F7] transition-colors focus-visible:outline-2 focus-visible:outline-[#FF6B00]"
          >
            <Menu className="w-[22px] h-[22px]" strokeWidth={1.9} />
          </button>
        </div>
      </header>
    </div>
  );
};
