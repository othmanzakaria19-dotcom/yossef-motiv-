import React, { useEffect, useState } from 'react';
import { isSafeImageUrl } from '../utils/storeLogic';

interface BrandMarkProps {
  brandName?: string;
  logoUrl?: string | null;
  logoShape?: 'auto' | 'rounded' | 'circle';
  inverted?: boolean;
  size?: 'sm' | 'md' | 'lg';
  hideTextWithLogo?: boolean;
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  brandName = 'YOUSSEF MOTIV',
  logoUrl = null,
  logoShape = 'rounded',
  inverted = false,
  size = 'md',
  hideTextWithLogo = false,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [logoUrl]);

  const iconSize = size === 'sm' ? 22 : size === 'lg' ? 34 : 26;
  const imgBox =
    size === 'sm' ? 'h-7 w-7' : size === 'lg' ? 'h-12 w-12' : 'h-8 w-8';
  const textSize =
    size === 'sm'
      ? 'text-[13px]'
      : size === 'lg'
        ? 'text-[22px]'
        : 'text-[15px] sm:text-[17px]';

  const chevronFill = inverted ? '#FFFFFF' : '#0A1D37';
  const wordColor = inverted ? 'text-white' : 'text-[#0A1D37]';
  const shapeClass =
    logoShape === 'circle'
      ? 'rounded-full object-cover'
      : logoShape === 'rounded'
        ? 'rounded-lg object-cover'
        : 'object-contain';

  const safeLogoUrl = logoUrl && isSafeImageUrl(logoUrl) ? logoUrl : null;

  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 select-none ${className}`}>
      {safeLogoUrl && !imgFailed ? (
        <img
          src={safeLogoUrl}
          alt={brandName}
          onError={() => setImgFailed(true)}
          className={`${imgBox} ${shapeClass} shrink-0`}
        />
      ) : (
        <svg
          width={iconSize}
          height={iconSize}
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M18.2 5.2L7.4 16L18.2 26.8C19.2 27.8 20.8 27.8 21.8 26.8L22.6 26C23.5 25.1 23.5 23.6 22.6 22.7L15.9 16L22.6 9.3C23.5 8.4 23.5 6.9 22.6 6L21.8 5.2C20.8 4.2 19.2 4.2 18.2 5.2Z"
            fill={chevronFill}
          />
          <rect
            x="22.5"
            y="12.2"
            width="7.6"
            height="7.6"
            rx="1.6"
            transform="rotate(45 26.3 16)"
            fill="#FF6B00"
          />
        </svg>
      )}
      {(!safeLogoUrl || imgFailed || !hideTextWithLogo) && (
        <span className={`font-extrabold tracking-[-0.03em] leading-none ${textSize} ${wordColor}`}>
          {brandName}
        </span>
      )}
    </span>
  );
};

export const DiamondSeparator: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="9"
    height="9"
    viewBox="0 0 12 12"
    fill="none"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    <path d="M5.5 1.5L1 6L5.5 10.5L7.1 8.9L4.2 6L7.1 3.1L5.5 1.5Z" fill="#2A62B6" />
    <rect x="8.1" y="4.1" width="3.2" height="3.2" rx="0.6" transform="rotate(45 9.7 5.7)" fill="#FF6B00" />
  </svg>
);

export const TikTokIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
  </svg>
);

export const YouTubeIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <rect x="2.5" y="5" width="19" height="14" rx="4" />
    <path d="M10 9.5L15 12L10 14.5V9.5Z" fill="currentColor" stroke="none" />
  </svg>
);

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <path d="M3 21l1.65-3.8A9 9 0 1112 21a8.95 8.95 0 01-4.1-.98L3 21z" />
    <path d="M9.5 8.8c.2-.3.5-.3.7-.3h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.4.4c-.2.2-.2.4-.1.6.5.9 1.3 1.7 2.2 2.2.2.1.4.1.6-.1l.4-.4c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.2.7-.5.9-.5.4-1.2.6-2 .4-1.7-.4-3.3-1.3-4.6-2.6-1.3-1.3-2.2-2.9-2.6-4.6-.2-.8 0-1.5.4-2z" />
  </svg>
);
