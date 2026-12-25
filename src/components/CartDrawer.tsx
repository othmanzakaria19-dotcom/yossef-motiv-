import React, { useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, Truck, X } from 'lucide-react';
import type { CartItem, CheckoutFormInput, OrderConfirmation } from '../types';
import {
  calculateCartTotals,
  createOrderConfirmation,
  formatPriceDh,
  validateCheckoutForm,
} from '../utils/storeLogic';
import { ProductMedia } from './StudioArt';

interface CartDrawerProps {
  open: boolean;
  cart: CartItem[];
  freeShippingThresholdDh: number;
  standardShippingDh: number;
  onClose: () => void;
  onUpdateQty: (lineId: string, delta: number) => void;
  onRemoveItem: (lineId: string) => void;
  onExploreProducts: () => void;
  onCompleteOrder: (order: OrderConfirmation) => void;
}

const INITIAL_FORM: CheckoutFormInput = {
  fullName: '',
  phone: '',
  city: '',
  address: '',
};

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  cart,
  freeShippingThresholdDh,
  standardShippingDh,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onExploreProducts,
  onCompleteOrder,
}) => {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [form, setForm] = useState<CheckoutFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormInput, string>>>({});
  const [lastOrder, setLastOrder] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open && step === 'confirmed' && cart.length > 0) {
      setStep('cart');
    }
  }, [open, cart.length, step]);

  if (!open) return null;

  const totals = calculateCartTotals(cart, freeShippingThresholdDh, standardShippingDh);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCheckoutForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    const order = createOrderConfirmation(
      cart,
      form,
      undefined,
      freeShippingThresholdDh,
      standardShippingDh
    );
    setLastOrder(order);
    onCompleteOrder(order);
    setForm(INITIAL_FORM);
    setStep('confirmed');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Votre panier"
      className="fixed inset-0 z-50 flex justify-end bg-black/35 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[440px] h-full bg-white shadow-[0_24px_64px_rgba(0,0,0,0.22)] flex flex-col animate-fone-drawer"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E6E8EC] flex items-center justify-between">
          <div>
            <h2 className="text-[18px] font-extrabold tracking-[-0.02em] text-[#0A1D37]">
              {step === 'checkout'
                ? 'Paiement à la livraison'
                : step === 'confirmed'
                  ? 'Commande confirmée'
                  : `Mon panier (${totals.itemCount})`}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le panier"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#0A1D37] hover:bg-[#F5F5F7] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Confirmed Order Receipt */}
        {step === 'confirmed' && lastOrder ? (
          <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center text-center justify-center">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
              <CheckCircle2 className="w-9 h-9" strokeWidth={2} />
            </div>
            <h3 className="text-[22px] font-extrabold text-[#0A1D37]">
              Merci {lastOrder.customerName} !
            </h3>
            <p className="mt-2 text-sm text-[#475467] max-w-xs">
              Votre commande <strong className="text-[#0A1D37]">{lastOrder.orderNumber}</strong> est enregistrée. Un conseiller vous confirmera la livraison par téléphone.
            </p>

            <div className="mt-6 w-full bg-[#F5F5F7] rounded-[20px] p-4 text-left space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[#667085]">Date</span>
                <span className="font-semibold text-[#0A1D37]">{lastOrder.createdAt}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#667085]">Ville</span>
                <span className="font-semibold text-[#0A1D37]">{lastOrder.city}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#667085]">Téléphone</span>
                <span className="font-semibold text-[#0A1D37] tabular-nums">{lastOrder.phone}</span>
              </div>
              <div className="pt-2 mt-2 border-t border-[#E6E8EC] flex justify-between text-base">
                <span className="font-bold text-[#0A1D37]">Total à payer (COD)</span>
                <span className="font-extrabold text-[#FF6B00] tabular-nums">
                  {formatPriceDh(lastOrder.totalDh)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setStep('cart');
                onClose();
              }}
              className="mt-6 w-full py-3.5 rounded-full bg-[#0A1D37] text-white text-sm font-bold hover:bg-[#132C52] transition-colors"
            >
              Continuer mes achats
            </button>
          </div>
        ) : cart.length === 0 ? (
          /* Empty Cart matching screenshot 4 */
          <div className="flex-1 p-8 flex flex-col items-center justify-center text-center">
            <h3 className="text-[22px] font-extrabold text-[#0A1D37]">
              Votre panier est vide
            </h3>
            <p className="mt-2 text-sm text-[#667085] max-w-xs">
              Découvrez nos coques iPhone Collection 2026 et nos écouteurs QCY.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onExploreProducts();
              }}
              className="mt-6 px-7 py-3 rounded-full border-[1.5px] border-[#0A0A0C] bg-white text-[#0A0A0C] text-sm font-semibold hover:bg-[#0A0A0C] hover:text-white transition-colors"
            >
              Explorer nos produits
            </button>
          </div>
        ) : step === 'checkout' ? (
          /* COD Checkout Form */
          <form onSubmit={handleSubmit} className="flex-1 flex flex-col overflow-hidden" noValidate>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <div className="rounded-[16px] bg-[#F5F5F7] p-3.5 flex items-center gap-3 text-xs text-[#475467]">
                <Truck className="w-4 h-4 text-[#FF6B00] shrink-0" />
                <span>
                  Paiement en espèces à la réception. Total :{' '}
                  <strong className="text-[#0A1D37] tabular-nums">
                    {formatPriceDh(totals.totalDh)}
                  </strong>
                </span>
              </div>

              <div>
                <label htmlFor="cod-name" className="block text-xs font-bold text-[#0A1D37] mb-1.5">
                  Nom complet
                </label>
                <input
                  id="cod-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Ex. Youssef Benali"
                  className="w-full h-11 px-4 rounded-[14px] border border-[#E6E8EC] text-sm text-[#0A1D37] outline-none focus:border-[#0A1D37]"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label htmlFor="cod-phone" className="block text-xs font-bold text-[#0A1D37] mb-1.5">
                  Téléphone
                </label>
                <input
                  id="cod-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="Ex. 06 12 34 56 78"
                  className="w-full h-11 px-4 rounded-[14px] border border-[#E6E8EC] text-sm text-[#0A1D37] outline-none focus:border-[#0A1D37]"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.phone}</p>
                )}
              </div>

              <div>
                <label htmlFor="cod-city" className="block text-xs font-bold text-[#0A1D37] mb-1.5">
                  Ville
                </label>
                <input
                  id="cod-city"
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Casablanca, Rabat, Berkane..."
                  className="w-full h-11 px-4 rounded-[14px] border border-[#E6E8EC] text-sm text-[#0A1D37] outline-none focus:border-[#0A1D37]"
                />
                {errors.city && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.city}</p>
                )}
              </div>

              <div>
                <label htmlFor="cod-address" className="block text-xs font-bold text-[#0A1D37] mb-1.5">
                  Adresse de livraison
                </label>
                <textarea
                  id="cod-address"
                  rows={3}
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="Quartier, rue, numéro d’immeuble ou appartement"
                  className="w-full p-3.5 rounded-[14px] border border-[#E6E8EC] text-sm text-[#0A1D37] outline-none focus:border-[#0A1D37] resize-none"
                />
                {errors.address && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.address}</p>
                )}
              </div>
            </div>

            <div className="p-5 border-t border-[#E6E8EC] space-y-2.5 bg-white">
              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#FF6B00] hover:bg-[#E85E00] text-white text-sm font-bold transition-colors"
              >
                Confirmer ma commande · {formatPriceDh(totals.totalDh)}
              </button>
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="w-full py-2.5 rounded-full text-xs font-semibold text-[#667085] hover:text-[#0A1D37]"
              >
                Retour au panier
              </button>
            </div>
          </form>
        ) : (
          /* Cart Items View */
          <>
            {/* Free shipping progress bar */}
            <div className="px-6 py-3.5 bg-[#F5F5F7] border-b border-[#E6E8EC]">
              <p className="text-xs font-semibold text-[#0A1D37] mb-2">
                {totals.qualifiesForFreeShipping
                  ? 'Livraison offerte débloquée !'
                  : `Plus que ${formatPriceDh(totals.freeShippingRemainingDh)} pour la livraison offerte (${freeShippingThresholdDh} Dh)`}
              </p>
              <div className="w-full h-1.5 rounded-full bg-black/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#FF6B00] transition-all duration-300"
                  style={{ width: `${totals.freeShippingProgressPct}%` }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {cart.map((item) => (
                <div
                  key={item.lineId}
                  className="flex items-center gap-3.5 p-2.5 rounded-[18px] bg-[#F8F9FA] border border-black/[0.04]"
                >
                  <div className="w-16 h-16 rounded-[14px] bg-white p-1.5 shrink-0 flex items-center justify-center overflow-hidden">
                    <ProductMedia
                      image={item.image}
                      art={item.art}
                      alt={item.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-bold text-[#0A1D37] truncate">
                      {item.name}
                    </p>
                    <p className="text-[12px] text-[#667085]">{item.option}</p>
                    <p className="mt-1 text-[13px] font-bold text-[#0A1D37] tabular-nums">
                      {formatPriceDh(item.priceDh * item.quantity)}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.lineId)}
                      aria-label={`Supprimer ${item.name}`}
                      className="text-[#98A2B3] hover:text-red-600 transition-colors p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="flex items-center gap-1 bg-white rounded-full border border-[#E6E8EC] p-0.5">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.lineId, -1)}
                        aria-label={`Diminuer la quantité de ${item.name}`}
                        className="w-6 h-6 rounded-full flex items-center justify-center text-[#0A1D37] hover:bg-[#F5F5F7]"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-5 text-center text-xs font-bold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.lineId, 1)}
                        aria-label={`Augmenter la quantité de ${item.name}`}
                        className="w-6 h-6 rounded-full flex items-center justify-center text-[#0A1D37] hover:bg-[#F5F5F7]"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-5 border-t border-[#E6E8EC] bg-white space-y-2.5">
              <div className="flex justify-between text-sm text-[#475467]">
                <span>Sous-total</span>
                <span className="font-semibold text-[#0A1D37] tabular-nums">
                  {formatPriceDh(totals.subtotalDh)}
                </span>
              </div>
              <div className="flex justify-between text-sm text-[#475467]">
                <span>Livraison Maroc</span>
                <span className="font-semibold text-[#0A1D37] tabular-nums">
                  {totals.shippingDh === 0 ? 'Offerte' : formatPriceDh(totals.shippingDh)}
                </span>
              </div>
              <div className="flex justify-between text-base pt-2 border-t border-[#E6E8EC]">
                <span className="font-bold text-[#0A1D37]">Total</span>
                <span className="font-extrabold text-[#0A1D37] tabular-nums">
                  {formatPriceDh(totals.totalDh)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-2 w-full py-3.5 rounded-full bg-[#0A0A0C] hover:bg-[#1C1E24] text-white text-sm font-bold transition-colors"
              >
                Commander (Paiement à la livraison)
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
