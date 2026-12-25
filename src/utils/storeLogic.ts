import type {
  CartItem,
  CaseSeries,
  CategoryId,
  CheckoutFormInput,
  CheckoutValidationResult,
  OrderConfirmation,
  Product,
} from '../types';

export const FREE_SHIPPING_THRESHOLD_DH = 500;
export const STANDARD_SHIPPING_DH = 35;

export function formatPriceDh(amount: number): string {
  const rounded = Math.round(amount);
  return `${rounded} Dh`;
}

export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function filterProductsByQuery(products: Product[], query: string): Product[] {
  const q = normalizeText(query);
  if (!q) {
    return products.slice(0, 6);
  }
  return products.filter((item) => {
    const haystack = normalizeText(
      [item.name, item.shortLabel ?? '', item.category, item.description, ...item.specs].join(' ')
    );
    return haystack.includes(q);
  });
}

export function filterCasesBySeries(products: Product[], series: CaseSeries): Product[] {
  return products.filter((item) => item.category === 'coques' && item.series === series);
}

export function filterProductsByCategory(
  products: Product[],
  category: CategoryId | 'all' | 'new'
): Product[] {
  if (category === 'all') return products;
  if (category === 'new') return products.filter((item) => Boolean(item.isNew));
  return products.filter((item) => item.category === category);
}

export function buildCartLineId(productId: string, option: string): string {
  return `${productId}::${normalizeText(option)}`;
}

export function addToCart(
  cart: CartItem[],
  product: Product,
  selectedOption?: string
): CartItem[] {
  const option = selectedOption && selectedOption.trim()
    ? selectedOption.trim()
    : product.options[0] ?? 'Standard';
  const lineId = buildCartLineId(product.id, option);
  const existing = cart.find((item) => item.lineId === lineId);

  if (existing) {
    return cart.map((item) =>
      item.lineId === lineId
        ? { ...item, quantity: Math.min(99, item.quantity + 1) }
        : item
    );
  }

  return [
    ...cart,
    {
      lineId,
      productId: product.id,
      name: product.name,
      priceDh: product.priceDh,
      option,
      quantity: 1,
      image: product.image,
      art: product.art,
    },
  ];
}

export function updateCartQuantity(
  cart: CartItem[],
  lineId: string,
  delta: number
): CartItem[] {
  return cart
    .map((item) =>
      item.lineId === lineId
        ? { ...item, quantity: item.quantity + delta }
        : item
    )
    .filter((item) => item.quantity > 0);
}

export function removeFromCart(cart: CartItem[], lineId: string): CartItem[] {
  return cart.filter((item) => item.lineId !== lineId);
}

export interface CartTotals {
  itemCount: number;
  subtotalDh: number;
  shippingDh: number;
  totalDh: number;
  freeShippingRemainingDh: number;
  freeShippingProgressPct: number;
  qualifiesForFreeShipping: boolean;
}

export function calculateCartTotals(
  cart: CartItem[],
  freeShippingThresholdDh = FREE_SHIPPING_THRESHOLD_DH,
  standardShippingDh = STANDARD_SHIPPING_DH
): CartTotals {
  const safeThreshold = Math.max(1, Number(freeShippingThresholdDh) || FREE_SHIPPING_THRESHOLD_DH);
  const safeShipping = Math.max(0, Number(standardShippingDh) || 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalDh = cart.reduce((sum, item) => sum + item.priceDh * item.quantity, 0);
  const qualifiesForFreeShipping = subtotalDh >= safeThreshold;
  const shippingDh =
    itemCount === 0 || qualifiesForFreeShipping ? 0 : safeShipping;
  const totalDh = subtotalDh + shippingDh;
  const freeShippingRemainingDh = Math.max(0, safeThreshold - subtotalDh);
  const freeShippingProgressPct = Math.min(
    100,
    Math.round((subtotalDh / safeThreshold) * 100)
  );

  return {
    itemCount,
    subtotalDh,
    shippingDh,
    totalDh,
    freeShippingRemainingDh,
    freeShippingProgressPct,
    qualifiesForFreeShipping,
  };
}

export function validateCheckoutForm(
  input: CheckoutFormInput
): CheckoutValidationResult {
  const errors: CheckoutValidationResult['errors'] = {};
  const name = input.fullName.trim();
  const phoneDigits = input.phone.replace(/[\s\-()]/g, '');
  const city = input.city.trim();
  const address = input.address.trim();

  if (name.length < 3) {
    errors.fullName = 'Veuillez saisir votre nom complet.';
  }

  const moroccanPhoneRegex = /^(\+212|00212|0)[5-7]\d{8}$/;
  if (!moroccanPhoneRegex.test(phoneDigits)) {
    errors.phone = 'Numéro marocain invalide (ex. 06 12 34 56 78).';
  }

  if (city.length < 2) {
    errors.city = 'Veuillez indiquer votre ville.';
  }

  if (address.length < 6) {
    errors.address = 'Veuillez préciser votre adresse de livraison.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateNewsletterEmail(email: string): boolean {
  const trimmed = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function createOrderConfirmation(
  cart: CartItem[],
  input: CheckoutFormInput,
  seedNumber?: number,
  freeShippingThresholdDh = FREE_SHIPPING_THRESHOLD_DH,
  standardShippingDh = STANDARD_SHIPPING_DH
): OrderConfirmation {
  const totals = calculateCartTotals(cart, freeShippingThresholdDh, standardShippingDh);
  const num = seedNumber ?? Math.floor(1000 + Math.random() * 8999);
  return {
    orderNumber: `YM-${num}`,
    customerName: input.fullName.trim(),
    phone: input.phone.trim(),
    city: input.city.trim(),
    address: input.address.trim(),
    items: cart.map((item) => ({ ...item })),
    subtotalDh: totals.subtotalDh,
    shippingDh: totals.shippingDh,
    totalDh: totals.totalDh,
    createdAt: new Date().toLocaleDateString('fr-MA', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }),
  };
}

export function verifyAdminPin(input: string, storedPin: string): boolean {
  const cleanedInput = input.trim();
  const cleanedStored = storedPin.trim();
  return cleanedInput.length >= 4 && cleanedInput === cleanedStored;
}

export function validatePinChange(
  newPin: string,
  confirmPin: string
): { valid: boolean; error?: string } {
  const pin = newPin.trim();
  if (pin.length < 4 || pin.length > 12) {
    return { valid: false, error: 'Le code doit contenir entre 4 et 12 caractères.' };
  }
  if (pin !== confirmPin.trim()) {
    return { valid: false, error: 'Les deux codes ne correspondent pas.' };
  }
  return { valid: true };
}

export function formatWhatsAppUrl(phone: string, text?: string): string {
  const digits = phone.replace(/\D/g, '');
  const normalized = digits.startsWith('0') ? `212${digits.slice(1)}` : digits;
  const base = `https://wa.me/${normalized || '212661000001'}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function isSafeHrefUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isSafeImageUrl(raw: string | null | undefined): boolean {
  if (!raw) return false;
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) return true;
  if (/^data:image\/(png|jpe?g|webp|gif|svg\+xml);base64,/i.test(trimmed)) return true;
  return isSafeHrefUrl(trimmed);
}

export function parseCommaList(raw: string): string[] {
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export function parseLineList(raw: string): string[] {
  return raw
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean);
}

export function filterAccessoryProducts(products: Product[]): Product[] {
  return products.filter((item) => item.category !== 'coques' && item.category !== 'audio');
}

export function createDraftProduct(category: CategoryId = 'audio', seedId?: string): Product {
  const id = seedId ?? `custom-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const defaultArtByCategory: Record<CategoryId, Product['art']> = {
    coques: 'case-orange',
    protection: 'cat-protection',
    charge: 'cat-charge',
    smartwatch: 'cat-smartwatch',
    audio: 'earbuds-noir',
    auto: 'cat-auto',
    'bag-wallet': 'cat-bag',
  };
  return {
    id,
    name: 'Nouveau Produit',
    shortLabel: 'NOUVEAU',
    category,
    series: category === 'coques' ? '17' : undefined,
    priceDh: 199,
    art: defaultArtByCategory[category],
    description: 'Ajoutez ici la description complète et les informations utiles du produit.',
    options: ['Standard'],
    isNew: true,
    inStock: true,
    specs: ['Qualité garantie', 'Paiement à la livraison'],
  };
}

