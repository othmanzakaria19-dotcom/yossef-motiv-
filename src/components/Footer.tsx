import React, { useState } from 'react';
import { ChevronDown, Instagram, Lock } from 'lucide-react';
import type { InfoModalType, SiteConfig } from '../types';
import {
  formatPriceDh,
  formatWhatsAppUrl,
  isSafeHrefUrl,
  validateNewsletterEmail,
} from '../utils/storeLogic';
import { BrandMark, WhatsAppIcon } from './BrandMark';

interface FooterProps {
  config: SiteConfig;
  cartCount: number;
  cartSubtotalDh: number;
  subscribedEmail: string | null;
  onSubscribe: (email: string) => void;
  onExploreProducts: () => void;
  onOpenCart: () => void;
  onOpenStores: () => void;
  onOpenBio: () => void;
  onOpenAdmin: () => void;
  onOpenInfo: (type: Exclude<InfoModalType, null>) => void;
}

export const Footer: React.FC<FooterProps> = ({
  config,
  cartCount,
  cartSubtotalDh,
  subscribedEmail,
  onSubscribe,
  onExploreProducts,
  onOpenCart,
  onOpenStores,
  onOpenBio,
  onOpenAdmin,
  onOpenInfo,
}) => {
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  const citiesLabel = config.stores.map((s) => s.city).join(' · ');

  const accordionItems = [
    {
      id: 'aide',
      title: 'Aide & Contact',
      content: (
        <div className="space-y-2 text-sm text-[#475467]">
          <p>{config.helpNote}</p>
          <p>Email : {config.contactEmail}</p>
          <button
            type="button"
            onClick={onOpenStores}
            className="font-semibold text-[#0A1D37] hover:text-[#FF6B00] underline underline-offset-4"
          >
            Voir nos magasins ({citiesLabel})
          </button>
        </div>
      ),
    },
    {
      id: 'infos',
      title: 'Informations',
      content: (
        <div className="space-y-1.5 text-sm text-[#475467]">
          <p>{config.infoText}</p>
          <p>
            Livraison express offerte dès {formatPriceDh(config.freeShippingThresholdDh)} d’achat (sinon{' '}
            {formatPriceDh(config.standardShippingDh)}).
          </p>
        </div>
      ),
    },
    {
      id: 'apropos',
      title: 'À propos',
      content: (
        <p className="text-sm text-[#475467] leading-relaxed">{config.aboutText}</p>
      ),
    },
  ];

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateNewsletterEmail(email)) {
      setEmailError('Veuillez saisir une adresse e-mail valide.');
      return;
    }
    setEmailError('');
    onSubscribe(email.trim());
    setEmail('');
  };

  return (
    <footer className="bg-[#F5F5F7] pt-6 sm:pt-10 overflow-hidden">
      {/* Inline Empty Cart / Active Cart Summary */}
      <div className="mx-auto max-w-2xl px-6 pb-12 text-center">
        {cartCount === 0 ? (
          <>
            <h2 className="text-[22px] sm:text-[26px] font-extrabold tracking-[-0.02em] text-[#0A1D37]">
              Votre panier est vide
            </h2>
            <button
              type="button"
              onClick={onExploreProducts}
              className="mt-5 px-8 py-3 rounded-full border-[1.5px] border-[#0A0A0C] bg-white text-[#0A0A0C] text-[14px] font-semibold hover:bg-[#0A0A0C] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Explorer nos produits
            </button>
          </>
        ) : (
          <>
            <h2 className="text-[22px] sm:text-[26px] font-extrabold tracking-[-0.02em] text-[#0A1D37] tabular-nums">
              {cartCount} article{cartCount > 1 ? 's' : ''} dans votre panier · {formatPriceDh(cartSubtotalDh)}
            </h2>
            <button
              type="button"
              onClick={onOpenCart}
              className="mt-5 px-8 py-3 rounded-full bg-[#FF6B00] text-white text-[14px] font-bold hover:bg-[#E85E00] transition-colors whitespace-nowrap shrink-0"
            >
              Finaliser la commande
            </button>
          </>
        )}
      </div>

      {/* Accordion Links + Newsletter */}
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="divide-y divide-[#E2E4E9] border-t border-b border-[#E2E4E9]">
          {accordionItems.map((item) => {
            const expanded = openAccordion === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpenAccordion(expanded ? null : item.id)}
                  className="w-full py-5 flex items-center justify-between text-left text-[16px] font-bold text-[#0A1D37] hover:text-[#FF6B00] transition-colors"
                >
                  <span>{item.title}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#667085] transition-transform duration-200 ${
                      expanded ? 'rotate-180 text-[#FF6B00]' : ''
                    }`}
                  />
                </button>
                {expanded && <div className="pb-5 pr-4">{item.content}</div>}
              </div>
            );
          })}
        </div>

        {/* Newsletter */}
        <div className="pt-8 pb-10">
          <p className="text-[14px] sm:text-[15px] text-[#344054] mb-4">
            {config.newsletterText}
          </p>
          {subscribedEmail ? (
            <p className="text-sm font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-5 py-3 inline-block">
              Merci ! Vous êtes inscrit avec {subscribedEmail}.
            </p>
          ) : (
            <form
              onSubmit={handleNewsletter}
              noValidate
              className="flex items-center gap-2.5 sm:gap-3"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Votre e-mail
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre e-mail"
                className="flex-1 min-w-0 h-12 rounded-full bg-white border border-[#E2E4E9] px-5 text-[14px] text-[#0A1D37] placeholder:text-[#98A2B3] outline-none focus:border-[#0A1D37]"
              />
              <button
                type="submit"
                className="h-12 px-6 sm:px-7 rounded-full bg-[#0A0A0C] hover:bg-[#1E2026] text-white text-[14px] font-bold transition-colors whitespace-nowrap shrink-0"
              >
                Envoyer
              </button>
            </form>
          )}
          {emailError && (
            <p className="mt-2 text-xs font-medium text-red-600">{emailError}</p>
          )}
        </div>
      </div>

      {/* Curved subtle bottom bar */}
      <div className="relative bg-gradient-to-b from-[#E7E8EC] to-[#D9DCE2] pt-9 pb-7 px-5 sm:px-8 rounded-t-[40px] sm:rounded-t-[64px]">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center justify-between gap-4 pb-7 border-b border-black/[0.08]">
            <BrandMark
              brandName={config.brandName}
              logoUrl={config.logoUrl}
              logoShape={config.logoShape}
              size="md"
            />

            <div className="flex items-center gap-3 sm:gap-4 text-[#0A1D37] shrink-0">
              <button
                type="button"
                onClick={onOpenBio}
                aria-label={`Ouvrir Link in Bio ${config.brandName}`}
                className="text-xs font-semibold hover:text-[#FF6B00] transition-colors whitespace-nowrap shrink-0 hidden sm:inline"
              >
                Link in Bio
              </button>
              <a
                href={isSafeHrefUrl(config.instagramUrl) ? config.instagramUrl : 'https://instagram.com'}
                target="_blank"
                rel="noreferrer"
                aria-label={`Instagram ${config.brandName}`}
                className="hover:text-[#FF6B00] transition-colors p-1"
              >
                <Instagram className="w-[22px] h-[22px]" strokeWidth={1.8} />
              </a>
              <a
                href={formatWhatsAppUrl(config.whatsappNumber)}
                target="_blank"
                rel="noreferrer"
                aria-label={`WhatsApp ${config.brandName}`}
                className="hover:text-[#FF6B00] transition-colors p-1"
              >
                <WhatsAppIcon className="w-[22px] h-[22px]" />
              </a>
            </div>
          </div>

          <div className="pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[13px] text-[#475467]">
            <p className="font-medium">{config.copyrightText}</p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onOpenInfo('confidentialite')}
                className="hover:text-[#0A1D37] transition-colors"
              >
                Confidentialité
              </button>
              <button
                type="button"
                onClick={() => onOpenInfo('conditions')}
                className="hover:text-[#0A1D37] transition-colors"
              >
                Conditions
              </button>
              <button
                type="button"
                onClick={() => onOpenInfo('cookies')}
                className="hover:text-[#0A1D37] transition-colors"
              >
                Cookies
              </button>
              <button
                type="button"
                onClick={onOpenAdmin}
                aria-label="Ouvrir l’espace Admin"
                className="inline-flex items-center gap-1.5 font-semibold text-[#0A1D37] hover:text-[#FF6B00] transition-colors"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Admin</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
