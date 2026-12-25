import React from 'react';
import {
  ArrowLeft,
  Globe,
  Headphones,
  Info,
  Instagram,
  Lock,
  Smartphone,
  Sparkles,
  Store,
  Wand2,
} from 'lucide-react';
import type { SiteConfig } from '../types';
import { formatPriceDh, formatWhatsAppUrl, isSafeHrefUrl, isSafeImageUrl } from '../utils/storeLogic';
import { BrandMark, TikTokIcon, WhatsAppIcon, YouTubeIcon } from './BrandMark';

interface LinkInBioViewProps {
  config: SiteConfig;
  onVisitStore: () => void;
  onOpenNouveautes: () => void;
  onOpenCoques: () => void;
  onOpenAudio: () => void;
  onOpenStores: () => void;
  onOpenAdmin: () => void;
  onOpenBioAi: () => void;
}

export const LinkInBioView: React.FC<LinkInBioViewProps> = ({
  config,
  onVisitStore,
  onOpenNouveautes,
  onOpenCoques,
  onOpenAudio,
  onOpenStores,
  onOpenAdmin,
  onOpenBioAi,
}) => {
  const citiesSubtitle = config.stores.map((s) => s.city).join(' • ');
  const desc = config.bioLinkDescriptions;
  const safeIg = isSafeHrefUrl(config.instagramUrl) ? config.instagramUrl : 'https://instagram.com';
  const safeTt = isSafeHrefUrl(config.tiktokUrl) ? config.tiktokUrl : 'https://tiktok.com';
  const safeYt = isSafeHrefUrl(config.youtubeUrl) ? config.youtubeUrl : 'https://youtube.com';

  const cards = [
    {
      id: 'nouveautes',
      title: 'Nouveautés',
      subtitle: desc?.nouveautes || 'Découvrez nos derniers arrivages',
      icon: (
        <div className="w-full h-full rounded-[14px] bg-gradient-to-br from-[#0A1D37] to-[#1D3B6B] text-white flex flex-col items-center justify-center gap-0.5">
          <Sparkles className="w-3.5 h-3.5 text-[#FF6B00]" aria-hidden="true" />
          <span className="text-[9px] font-extrabold leading-[1.08] tracking-[0.03em] text-center">
            NEW
            <br />
            ARRIVAL
          </span>
        </div>
      ),
      onClick: onOpenNouveautes,
    },
    {
      id: 'coques',
      title: 'Coques',
      subtitle: desc?.coques || 'Large choix pour tous les modèles',
      icon: (
        <div className="w-full h-full rounded-[14px] bg-[#EEF1F5] flex items-center justify-center text-[#0A1D37]">
          <Smartphone className="w-6 h-6" strokeWidth={2} />
        </div>
      ),
      onClick: onOpenCoques,
    },
    {
      id: 'audio',
      title: 'Audio',
      subtitle: desc?.audio || 'Écouteurs, casques & enceintes',
      icon: (
        <div className="w-full h-full rounded-[14px] bg-gradient-to-br from-[#0A1D37] to-[#152E52] flex items-center justify-center text-white">
          <Headphones className="w-6 h-6 text-[#FF9D47]" strokeWidth={2} />
        </div>
      ),
      onClick: onOpenAudio,
    },
    {
      id: 'whatsapp',
      title: 'WhatsApp',
      subtitle: desc?.whatsapp || 'Contactez-nous rapidement',
      href: formatWhatsAppUrl(config.whatsappNumber),
      icon: (
        <div className="w-full h-full rounded-[14px] bg-[#0A1D37] flex items-center justify-center text-white">
          <WhatsAppIcon className="w-6 h-6" />
        </div>
      ),
    },
    {
      id: 'magasins',
      title: 'Nos magasins',
      subtitle: citiesSubtitle || desc?.magasins || 'Casablanca • Berkane',
      icon: (
        <div className="w-full h-full rounded-[14px] bg-[#F2F4F7] flex items-center justify-center text-[#0A1D37] relative">
          <Store className="w-6 h-6 text-[#0A1D37]" strokeWidth={1.9} />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B00] absolute top-2 right-2" aria-hidden="true" />
        </div>
      ),
      onClick: onOpenStores,
    },
    {
      id: 'visiter',
      title: `Visiter ${config.brandName}`,
      subtitle: desc?.visiter || 'Toute la boutique en ligne',
      icon: (
        <div className="w-full h-full rounded-[14px] bg-[#EEF3FA] flex items-center justify-center text-[#0A1D37]">
          <Globe className="w-6 h-6 text-[#0A1D37]" strokeWidth={1.9} />
        </div>
      ),
      onClick: onVisitStore,
    },
  ];

  const headline = (config.welcomeTitle || `Bienvenue chez ${config.brandName}`).replace(/\.+$/, '').trim();

  return (
    <main className="min-h-screen bg-[#F4F6F9] flex flex-col items-center px-4 py-8 sm:py-12">
      <div className="w-full max-w-[440px] flex flex-col items-center">
        {/* Top utility row */}
        <div className="w-full flex items-center justify-between gap-2 mb-4">
          <button
            type="button"
            onClick={onVisitStore}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475467] hover:text-[#0A1D37] transition-colors py-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Boutique</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenBioAi}
              aria-label="Ouvrir l’assistant IA Bio"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#FF6B00] hover:text-[#E85E00] transition-colors py-1"
            >
              <Wand2 className="w-3.5 h-3.5" />
              <span>IA Bio</span>
            </button>
            <button
              type="button"
              onClick={onOpenAdmin}
              aria-label="Modifier le site (Admin)"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475467] hover:text-[#0A1D37] transition-colors py-1"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Admin</span>
            </button>
          </div>
        </div>

        {/* Circular dark navy brand badge */}
        <div className="w-[108px] h-[108px] rounded-full bg-[#0A1D37] shadow-[0_14px_34px_rgba(10,29,55,0.22)] flex items-center justify-center p-2.5 overflow-hidden">
          {config.logoUrl && isSafeImageUrl(config.logoUrl) ? (
            <img
              src={config.logoUrl}
              alt={config.brandName}
              className={`w-full h-full ${
                config.logoShape === 'circle'
                  ? 'rounded-full object-cover'
                  : config.logoShape === 'rounded'
                    ? 'rounded-2xl object-cover'
                    : 'object-contain'
              }`}
            />
          ) : (
            <BrandMark
              brandName={(config.brandName || 'YM')
                .split(/\s+/)
                .filter(Boolean)
                .map((w) => w[0])
                .join('')
                .slice(0, 3)
                .toUpperCase()}
              inverted
              size="md"
            />
          )}
        </div>

        <h1 className="mt-5 text-[26px] sm:text-[30px] font-extrabold tracking-[-0.03em] text-[#0A1D37] text-center leading-tight text-balance">
          {headline} <span className="text-[#FF6B00]">.</span>
        </h1>
        <p className="mt-1.5 text-[15px] font-medium text-[#667085] text-center">
          {config.welcomeSubtitle}
        </p>

        {/* Information / About card */}
        {config.bioAbout?.trim() && (
          <div className="mt-5 w-full bg-white rounded-[20px] p-4 border border-black/[0.04] shadow-[0_4px_16px_rgba(10,29,55,0.03)]">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#0A1D37] mb-1.5">
              <Info className="w-3.5 h-3.5 text-[#FF6B00]" />
              <span>Informations</span>
            </div>
            <p className="text-[13px] leading-relaxed text-[#475467]">
              {config.bioAbout}
            </p>
            <div className="mt-2.5 pt-2.5 border-t border-[#F0F2F5] flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-[#667085]">
              <span>Livraison offerte dès {formatPriceDh(config.freeShippingThresholdDh)}</span>
              <span>{config.whatsappNumber}</span>
            </div>
          </div>
        )}

        {/* 6 link cards */}
        <div className="mt-5 w-full flex flex-col gap-3.5">
          {cards.map((card) => {
            const inner = (
              <>
                <div className="w-[54px] h-[54px] shrink-0 overflow-hidden">
                  {card.icon}
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <p className="text-[16px] font-extrabold tracking-[-0.015em] text-[#0A1D37] leading-snug truncate">
                    {card.title}
                  </p>
                  <p className="text-[13px] text-[#667085] truncate">
                    {card.subtitle}
                  </p>
                </div>
              </>
            );

            const baseClass =
              'w-full bg-white rounded-[20px] p-3 pr-5 shadow-[0_4px_16px_rgba(10,29,55,0.04)] hover:shadow-[0_10px_24px_rgba(10,29,55,0.08)] border border-black/[0.03] flex items-center gap-4 transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#FF6B00]';

            if (card.href) {
              return (
                <a
                  key={card.id}
                  href={card.href}
                  target="_blank"
                  rel="noreferrer"
                  className={baseClass}
                >
                  {inner}
                </a>
              );
            }

            return (
              <button
                key={card.id}
                type="button"
                onClick={card.onClick}
                className={baseClass}
              >
                {inner}
              </button>
            );
          })}
        </div>

        {/* Social icons */}
        <div className="mt-9 flex items-center justify-center gap-4">
          <a
            href={safeIg}
            target="_blank"
            rel="noreferrer"
            aria-label={`${config.brandName} sur Instagram`}
            className="w-12 h-12 rounded-full bg-white border border-black/[0.06] shadow-[0_4px_12px_rgba(10,29,55,0.05)] flex items-center justify-center text-[#0A1D37] hover:text-[#FF6B00] hover:-translate-y-0.5 transition-all"
          >
            <Instagram className="w-5 h-5" strokeWidth={1.8} />
          </a>
          <a
            href={safeTt}
            target="_blank"
            rel="noreferrer"
            aria-label={`${config.brandName} sur TikTok`}
            className="w-12 h-12 rounded-full bg-white border border-black/[0.06] shadow-[0_4px_12px_rgba(10,29,55,0.05)] flex items-center justify-center text-[#0A1D37] hover:text-[#FF6B00] hover:-translate-y-0.5 transition-all"
          >
            <TikTokIcon className="w-5 h-5" />
          </a>
          <a
            href={safeYt}
            target="_blank"
            rel="noreferrer"
            aria-label={`${config.brandName} sur YouTube`}
            className="w-12 h-12 rounded-full bg-white border border-black/[0.06] shadow-[0_4px_12px_rgba(10,29,55,0.05)] flex items-center justify-center text-[#0A1D37] hover:text-[#FF6B00] hover:-translate-y-0.5 transition-all"
          >
            <YouTubeIcon className="w-5 h-5" />
          </a>
        </div>

        <button
          type="button"
          onClick={onVisitStore}
          className="mt-5 text-[13px] font-medium text-[#667085] hover:text-[#0A1D37] transition-colors"
        >
          {config.websiteLabel}
        </button>
      </div>
    </main>
  );
};
