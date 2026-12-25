import React, { useState } from 'react';
import { Package } from 'lucide-react';
import type { ArtVariant } from '../types';
import { isSafeImageUrl } from '../utils/storeLogic';

interface StudioArtProps {
  variant: ArtVariant;
  className?: string;
}

export const StudioArt: React.FC<StudioArtProps> = ({ variant, className = 'w-full h-full' }) => {
  switch (variant) {
    case 'earbuds-r70':
      return (
        <svg viewBox="0 0 220 220" className={className} role="img" aria-label="QCY Crossky R70 Noir">
          <defs>
            <linearGradient id="r70Case" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2A2D33" />
              <stop offset="100%" stopColor="#090A0D" />
            </linearGradient>
            <linearGradient id="r70Metal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D7DAE0" />
              <stop offset="50%" stopColor="#7A7F8A" />
              <stop offset="100%" stopColor="#2C3038" />
            </linearGradient>
            <radialGradient id="r70Shadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#000000" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="110" cy="176" rx="74" ry="12" fill="url(#r70Shadow)" />
          {/* Open charging case lid */}
          <path d="M36 126 C36 92 64 78 110 78 C156 78 184 92 184 126 Z" fill="#181A1F" />
          <path d="M46 124 C46 98 70 86 110 86 C150 86 174 98 174 124 Z" fill="#0B0C0F" />
          {/* Bottom case base */}
          <path d="M32 126 H188 V142 C188 164 162 174 110 174 C58 174 32 164 32 142 Z" fill="url(#r70Case)" />
          <rect x="103" y="156" width="14" height="3" rx="1.5" fill="#E5E7EB" opacity="0.85" />
          {/* Left earhook earbud */}
          <path
            d="M84 134 C66 130 56 110 58 88 C60 66 78 52 94 58 C108 64 106 86 98 106 L88 134"
            fill="none"
            stroke="#1C1F24"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <ellipse cx="83" cy="94" rx="18" ry="12" transform="rotate(-32 83 94)" fill="url(#r70Metal)" />
          <ellipse cx="83" cy="94" rx="13" ry="8" transform="rotate(-32 83 94)" fill="#2D3138" />
          <circle cx="80" cy="96" r="2.2" fill="#D7DAE0" />
          {/* Right earhook earbud */}
          <path
            d="M136 134 C154 130 164 110 162 88 C160 66 142 52 126 58 C112 64 114 86 122 106 L132 134"
            fill="none"
            stroke="#1C1F24"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <ellipse cx="137" cy="94" rx="18" ry="12" transform="rotate(32 137 94)" fill="url(#r70Metal)" />
          <ellipse cx="137" cy="94" rx="13" ry="8" transform="rotate(32 137 94)" fill="#2D3138" />
          <circle cx="140" cy="96" r="2.2" fill="#D7DAE0" />
        </svg>
      );

    case 'earbuds-c30':
      return (
        <svg viewBox="0 0 220 220" className={className} role="img" aria-label="QCY Crossky C30 Noir">
          <defs>
            <linearGradient id="c30Body" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B3E45" />
              <stop offset="55%" stopColor="#17191E" />
              <stop offset="100%" stopColor="#08090B" />
            </linearGradient>
            <radialGradient id="c30Shadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#000000" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="110" cy="172" rx="64" ry="11" fill="url(#c30Shadow)" />
          {/* Open lid */}
          <path d="M52 106 C52 68 78 52 110 52 C142 52 168 68 168 106 Z" fill="#23262C" />
          <path d="M60 106 C60 76 82 62 110 62 C138 62 160 76 160 106 Z" fill="#0B0C0E" />
          {/* Left clip-on bud */}
          <path d="M68 108 C64 88 86 78 96 98" fill="none" stroke="#363A42" strokeWidth="8" strokeLinecap="round" />
          <circle cx="72" cy="108" r="11" fill="#181A1F" stroke="#535863" strokeWidth="1.5" />
          <circle cx="96" cy="106" r="8" fill="#121417" />
          {/* Right clip-on bud */}
          <path d="M152 108 C156 88 134 78 124 98" fill="none" stroke="#363A42" strokeWidth="8" strokeLinecap="round" />
          <circle cx="148" cy="108" r="11" fill="#181A1F" stroke="#535863" strokeWidth="1.5" />
          <circle cx="124" cy="106" r="8" fill="#121417" />
          {/* Rounded pebble lower shell */}
          <path d="M46 106 H174 C174 148 148 170 110 170 C72 170 46 148 46 106 Z" fill="url(#c30Body)" />
          <path d="M54 108 H166" stroke="#525660" strokeWidth="1.2" opacity="0.5" />
          <circle cx="110" cy="133" r="2.5" fill="#E5E7EB" opacity="0.85" />
        </svg>
      );

    case 'case-blue':
      return (
        <svg viewBox="0 0 220 220" className={className} role="img" aria-label="Coque iPhone Bleu Ardoise">
          <defs>
            <linearGradient id="blueCaseGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#466389" />
              <stop offset="55%" stopColor="#354F73" />
              <stop offset="100%" stopColor="#263A57" />
            </linearGradient>
            <radialGradient id="blueShadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0A1D37" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#0A1D37" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="110" cy="198" rx="44" ry="8" fill="url(#blueShadow)" />
          <rect x="64" y="22" width="92" height="170" rx="22" fill="url(#blueCaseGrad)" />
          <rect x="66" y="24" width="88" height="166" rx="20" fill="none" stroke="#6F8BB0" strokeWidth="1" opacity="0.45" />
          {/* Camera pill */}
          <rect x="75" y="34" width="28" height="50" rx="14" fill="#2A4060" stroke="#7A95B8" strokeWidth="1.5" />
          <circle cx="89" cy="48" r="9" fill="#0B111A" stroke="#CBD5E1" strokeWidth="1.6" />
          <circle cx="89" cy="48" r="4.5" fill="#1E293B" />
          <circle cx="89" cy="70" r="9" fill="#0B111A" stroke="#CBD5E1" strokeWidth="1.6" />
          <circle cx="89" cy="70" r="4.5" fill="#1E293B" />
          <circle cx="112" cy="59" r="3" fill="#FDE68A" opacity="0.85" />
        </svg>
      );

    case 'case-striped':
      return (
        <svg viewBox="0 0 220 220" className={className} role="img" aria-label="Coque iPhone 17 Air Tissé Terracotta">
          <defs>
            <linearGradient id="wovenGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#85736E" />
              <stop offset="35%" stopColor="#6A4D48" />
              <stop offset="68%" stopColor="#B8533E" />
              <stop offset="100%" stopColor="#3B2320" />
            </linearGradient>
            <pattern id="knitLines" width="8" height="6" patternUnits="userSpaceOnUse">
              <line x1="0" y1="2" x2="8" y2="2" stroke="#FFFFFF" strokeWidth="0.6" strokeOpacity="0.16" />
              <line x1="0" y1="5" x2="8" y2="5" stroke="#000000" strokeWidth="0.8" strokeOpacity="0.18" />
            </pattern>
            <clipPath id="stripedClip">
              <rect x="64" y="22" width="92" height="170" rx="22" />
            </clipPath>
          </defs>
          <ellipse cx="110" cy="198" rx="44" ry="8" fill="#000000" opacity="0.14" />
          <g clipPath="url(#stripedClip)">
            <rect x="64" y="22" width="92" height="170" fill="url(#wovenGrad)" />
            <rect x="64" y="22" width="92" height="170" fill="url(#knitLines)" />
            <rect x="64" y="96" width="92" height="18" fill="#3F2D2B" opacity="0.4" />
            <rect x="64" y="138" width="92" height="14" fill="#D96B4F" opacity="0.55" />
          </g>
          <rect x="65" y="23" width="90" height="168" rx="21" fill="none" stroke="#2D1A18" strokeWidth="1.5" />
          {/* Horizontal Air camera bar */}
          <rect x="74" y="34" width="72" height="26" rx="13" fill="#EAE4DB" stroke="#9B8E82" strokeWidth="1.4" />
          <circle cx="88" cy="47" r="8.5" fill="#18191C" stroke="#B8ADA2" strokeWidth="1.4" />
          <circle cx="88" cy="47" r="4" fill="#2A303C" />
          <circle cx="133" cy="47" r="2.8" fill="#C9BEB0" />
        </svg>
      );

    case 'cat-protection':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="34" y="12" width="38" height="72" rx="8" fill="#1E3A8A" opacity="0.88" />
          <rect x="26" y="16" width="38" height="72" rx="8" fill="#111827" stroke="#94A3B8" strokeWidth="1.6" />
          <rect x="30" y="22" width="30" height="60" rx="5" fill="#0F172A" />
          <path d="M32 34 L58 24 L58 34 L32 44 Z" fill="#FFFFFF" opacity="0.16" />
        </svg>
      );

    case 'cat-charge':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="22" y="28" width="24" height="34" rx="5" fill="#111827" />
          <rect x="28" y="62" width="3" height="10" rx="1" fill="#64748B" />
          <rect x="37" y="62" width="3" height="10" rx="1" fill="#64748B" />
          <rect x="52" y="20" width="28" height="58" rx="6" fill="#1F2937" stroke="#94A3B8" strokeWidth="1.4" />
          <rect x="57" y="27" width="18" height="12" rx="2" fill="#38BDF8" opacity="0.7" />
          <path d="M46 44 C50 44 48 54 52 54" fill="none" stroke="#FF6B00" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'cat-smartwatch':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="40" y="10" width="20" height="80" rx="6" fill="#1F2937" />
          <circle cx="50" cy="50" r="24" fill="#0F172A" stroke="#64748B" strokeWidth="2.2" />
          <circle cx="50" cy="50" r="19" fill="#020617" />
          <line x1="50" y1="50" x2="50" y2="38" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="50" y1="50" x2="59" y2="54" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" />
          <circle cx="50" cy="50" r="2" fill="#FFFFFF" />
        </svg>
      );

    case 'cat-auto':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="34" y="18" width="24" height="54" rx="8" fill="#18181B" />
          <rect x="39" y="26" width="14" height="18" rx="3" fill="#3F3F46" />
          <path d="M58 40 L74 34 L72 64 L58 60 Z" fill="#DC2626" opacity="0.88" />
          <rect x="26" y="72" width="46" height="6" rx="3" fill="#71717A" />
        </svg>
      );

    case 'cat-bag':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M36 22 C36 14 52 14 52 22" fill="none" stroke="#1E3A5F" strokeWidth="4" strokeLinecap="round" />
          <rect x="22" y="22" width="44" height="60" rx="10" fill="#1E3A5F" />
          <rect x="28" y="48" width="32" height="26" rx="5" fill="#132944" />
          <rect x="36" y="22" width="4" height="28" fill="#0F1F33" />
          <rect x="48" y="22" width="4" height="28" fill="#0F1F33" />
          <rect x="48" y="60" width="36" height="24" rx="5" fill="#111827" stroke="#64748B" strokeWidth="1.2" />
        </svg>
      );

    default:
      return (
        <div className="flex items-center justify-center w-full h-full text-[#667085]">
          <Package className="w-8 h-8" />
        </div>
      );
  }
};

interface ProductMediaProps {
  image?: string;
  art: ArtVariant;
  alt: string;
  className?: string;
}

export const ProductMedia: React.FC<ProductMediaProps> = ({
  image,
  art,
  alt,
  className = 'w-full h-full object-contain',
}) => {
  const [failed, setFailed] = useState(false);

  React.useEffect(() => {
    setFailed(false);
  }, [image]);

  if (image && isSafeImageUrl(image) && !failed) {
    return (
      <img
        src={image}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
        loading="lazy"
      />
    );
  }

  return <StudioArt variant={art} className="w-full h-full object-contain" />;
};
