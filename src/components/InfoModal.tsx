import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import type { InfoModalType } from '../types';
import { formatPriceDh } from '../utils/storeLogic';

interface InfoModalProps {
  type: InfoModalType;
  brandName: string;
  freeShippingThresholdDh: number;
  standardShippingDh: number;
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({
  type,
  brandName,
  freeShippingThresholdDh,
  standardShippingDh,
  onClose,
}) => {
  useEffect(() => {
    if (!type) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [type, onClose]);

  if (!type) return null;

  const content: Record<Exclude<InfoModalType, null>, { title: string; body: string[] }> = {
    confidentialite: {
      title: 'Politique de confidentialité',
      body: [
        `${brandName} utilise vos coordonnées uniquement pour traiter et livrer vos commandes au Maroc ainsi que pour vous envoyer nos nouveautés si vous êtes inscrit à la newsletter.`,
        'Vos données personnelles ne sont jamais revendues ni partagées avec des tiers non liés à l’expédition de votre colis.',
      ],
    },
    conditions: {
      title: 'Conditions générales de vente',
      body: [
        `Tous les prix affichés sur ${brandName} sont exprimés en Dirhams marocains (Dh). Le paiement s’effectue en espèces à la livraison (COD).`,
        `La livraison est offerte à partir de ${formatPriceDh(freeShippingThresholdDh)} d’achat. En dessous de ce montant, des frais fixes de ${formatPriceDh(standardShippingDh)} s’appliquent.`,
      ],
    },
    cookies: {
      title: 'Gestion des cookies',
      body: [
        'Ce site utilise uniquement le stockage local de votre navigateur pour conserver votre panier, votre inscription newsletter et vos personnalisations d’administration.',
      ],
    },
  };

  const doc = content[type];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={doc.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white rounded-[26px] shadow-[0_24px_64px_rgba(0,0,0,0.22)] p-6 animate-fone-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[19px] font-extrabold text-[#0A1D37]">{doc.title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="w-8 h-8 rounded-full hover:bg-[#F5F5F7] flex items-center justify-center text-[#0A1D37]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-3 text-sm leading-relaxed text-[#475467]">
          {doc.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </div>
  );
};
