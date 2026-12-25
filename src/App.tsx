import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import type {
  AdminTab,
  CartItem,
  CategoryId,
  InfoModalType,
  OrderConfirmation,
  Product,
  SiteConfig,
  ViewMode,
} from './types';
import { DEFAULT_ADMIN_PIN, DEFAULT_SITE_CONFIG, PRODUCTS } from './data/catalog';
import {
  addToCart,
  calculateCartTotals,
  removeFromCart,
  updateCartQuantity,
} from './utils/storeLogic';
import { AnnouncementBar } from './components/AnnouncementBar';
import { FloatingHeader } from './components/FloatingHeader';
import { HeroCarousel } from './components/HeroCarousel';
import { CoquesSection } from './components/CoquesSection';
import { EarbudsSection } from './components/EarbudsSection';
import { AccessoriesSection } from './components/AccessoriesSection';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { NavDrawer } from './components/NavDrawer';
import { CartDrawer } from './components/CartDrawer';
import { ProductModal } from './components/ProductModal';
import { CategoryShelfModal } from './components/CategoryShelfModal';
import { StoresModal } from './components/StoresModal';
import { InfoModal } from './components/InfoModal';
import { LinkInBioView } from './components/LinkInBioView';
import { AdminPinModal } from './components/AdminPinModal';
import { AdminEditorModal } from './components/AdminEditorModal';

const CART_STORAGE_KEY = 'youssef_motiv_cart_v1';
const NEWSLETTER_STORAGE_KEY = 'youssef_motiv_newsletter_v1';
const ORDERS_STORAGE_KEY = 'youssef_motiv_orders_v1';
const CONFIG_STORAGE_KEY = 'youssef_motiv_config_v1';
const PRODUCTS_STORAGE_KEY = 'youssef_motiv_products_v1';
const PIN_STORAGE_KEY = 'youssef_motiv_pin_v1';

function readInitialView(): ViewMode {
  if (typeof window === 'undefined') return 'store';
  const params = new URLSearchParams(window.location.search);
  return params.get('view') === 'bio' ? 'bio' : 'store';
}

function readStoredCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readStoredConfig(): SiteConfig {
  if (typeof window === 'undefined') return DEFAULT_SITE_CONFIG;
  try {
    const raw = window.localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONFIG;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return DEFAULT_SITE_CONFIG;
    return {
      ...DEFAULT_SITE_CONFIG,
      ...parsed,
      bioLinkDescriptions: {
        ...DEFAULT_SITE_CONFIG.bioLinkDescriptions,
        ...(parsed.bioLinkDescriptions && typeof parsed.bioLinkDescriptions === 'object'
          ? parsed.bioLinkDescriptions
          : {}),
      },
      announcements: Array.isArray(parsed.announcements)
        ? parsed.announcements
        : DEFAULT_SITE_CONFIG.announcements,
      stores: Array.isArray(parsed.stores) && parsed.stores.length > 0
        ? parsed.stores
        : DEFAULT_SITE_CONFIG.stores,
    };
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

function readStoredProducts(): Product[] {
  if (typeof window === 'undefined') return PRODUCTS;
  try {
    const raw = window.localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (!raw) return PRODUCTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : PRODUCTS;
  } catch {
    return PRODUCTS;
  }
}

function readStoredPin(): string {
  if (typeof window === 'undefined') return DEFAULT_ADMIN_PIN;
  try {
    const raw = window.localStorage.getItem(PIN_STORAGE_KEY);
    return raw && raw.trim().length >= 4 ? raw.trim() : DEFAULT_ADMIN_PIN;
  } catch {
    return DEFAULT_ADMIN_PIN;
  }
}

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>(readInitialView);
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(readStoredConfig);
  const [products, setProducts] = useState<Product[]>(readStoredProducts);
  const [adminPin, setAdminPin] = useState<string>(readStoredPin);
  const [selectedSeries, setSelectedSeries] = useState<'17' | '16' | '15'>('17');
  const [cart, setCart] = useState<CartItem[]>(readStoredCart);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      return window.localStorage.getItem(NEWSLETTER_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  // Modals & Drawers
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [storesOpen, setStoresOpen] = useState(false);
  const [pinModalOpen, setPinModalOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorInitialTab, setEditorInitialTab] = useState<AdminTab>('brand');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<CategoryId | 'all' | 'new' | null>(null);
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.title = `${siteConfig.brandName} — ${siteConfig.welcomeSubtitle}`;
  }, [siteConfig.brandName, siteConfig.welcomeSubtitle]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(siteConfig));
    } catch {
      // Ignore storage quota errors
    }
  }, [siteConfig]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors
    }
  }, [products]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PIN_STORAGE_KEY, adminPin);
    } catch {
      // Ignore storage quota errors
    }
  }, [adminPin]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  const totals = calculateCartTotals(
    cart,
    siteConfig.freeShippingThresholdDh,
    siteConfig.standardShippingDh
  );

  const showToast = (msg: string) => setToast(msg);

  const handleAddToCart = (product: Product, option?: string) => {
    setCart((prev) => addToCart(prev, product, option));
    showToast(`${product.name} ajouté au panier`);
  };

  const handleUpdateQty = (lineId: string, delta: number) => {
    setCart((prev) => updateCartQuantity(prev, lineId, delta));
  };

  const handleRemoveItem = (lineId: string) => {
    setCart((prev) => removeFromCart(prev, lineId));
  };

  const handleCompleteOrder = (order: OrderConfirmation) => {
    setCart([]);
    try {
      const existingRaw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      window.localStorage.setItem(
        ORDERS_STORAGE_KEY,
        JSON.stringify([order, ...(Array.isArray(existing) ? existing : [])])
      );
    } catch {
      // Ignore storage errors
    }
    showToast(`Commande ${order.orderNumber} enregistrée`);
  };

  const handleSubscribe = (email: string) => {
    setSubscribedEmail(email);
    try {
      window.localStorage.setItem(NEWSLETTER_STORAGE_KEY, email);
    } catch {
      // Ignore storage errors
    }
    showToast('Inscription newsletter confirmée');
  };

  const handleSaveConfig = (next: SiteConfig) => {
    setSiteConfig(next);
    showToast('Modifications enregistrées');
  };

  const openAdmin = (targetTab: AdminTab = 'brand') => {
    setEditorInitialTab(targetTab);
    setPinModalOpen(true);
  };

  const handleResetAll = () => {
    setSiteConfig(DEFAULT_SITE_CONFIG);
    setProducts(PRODUCTS);
    setAdminPin(DEFAULT_ADMIN_PIN);
    showToast('Boutique réinitialisée');
  };

  const jumpToSection = (sectionId: string) => {
    if (viewMode !== 'store') {
      setViewMode('store');
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openCategory = (catId: CategoryId) => {
    if (catId === 'coques') {
      setCategoryFilter(null);
      jumpToSection('coques');
    } else if (catId === 'audio') {
      setCategoryFilter(null);
      jumpToSection('earbuds');
    } else {
      setCategoryFilter(catId);
    }
  };

  const switchView = (mode: ViewMode) => {
    setViewMode(mode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const url = new URL(window.location.href);
    if (mode === 'bio') {
      url.searchParams.set('view', 'bio');
    } else {
      url.searchParams.delete('view');
    }
    window.history.replaceState({}, '', url.toString());
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#0A1D37] flex flex-col">
      {viewMode === 'bio' ? (
        <LinkInBioView
          config={siteConfig}
          onVisitStore={() => switchView('store')}
          onOpenNouveautes={() => {
            switchView('store');
            setCategoryFilter('new');
          }}
          onOpenCoques={() => jumpToSection('coques')}
          onOpenAudio={() => jumpToSection('earbuds')}
          onOpenStores={() => setStoresOpen(true)}
          onOpenAdmin={() => openAdmin('brand')}
          onOpenBioAi={() => openAdmin('bio')}
        />
      ) : (
        <>
          <AnnouncementBar messages={siteConfig.announcements} />

          <FloatingHeader
            brandName={siteConfig.brandName}
            logoUrl={siteConfig.logoUrl}
            logoShape={siteConfig.logoShape}
            cartCount={totals.itemCount}
            onOpenSearch={() => setSearchOpen(true)}
            onOpenCart={() => setCartOpen(true)}
            onOpenMenu={() => setMenuOpen(true)}
            onGoHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            onOpenBio={() => switchView('bio')}
            onOpenStores={() => setStoresOpen(true)}
            onJumpToSection={jumpToSection}
          />

          <main className="flex-1">
            <HeroCarousel
              onExploreAudio={() => jumpToSection('earbuds')}
              onExploreCases={() => jumpToSection('coques')}
            />

            <CoquesSection
              products={products}
              selectedSeries={selectedSeries}
              onSelectSeries={setSelectedSeries}
              onSelectProduct={(p) => setActiveProduct(p)}
              onViewAllCases={() => setCategoryFilter('coques')}
            />

            <EarbudsSection
              products={products}
              onSelectProduct={(p) => setActiveProduct(p)}
              onQuickAdd={(p) => handleAddToCart(p)}
            />

            <AccessoriesSection
              products={products}
              onSelectProduct={(p) => setActiveProduct(p)}
              onQuickAdd={(p) => handleAddToCart(p)}
            />
          </main>

          <Footer
            config={siteConfig}
            cartCount={totals.itemCount}
            cartSubtotalDh={totals.subtotalDh}
            subscribedEmail={subscribedEmail}
            onSubscribe={handleSubscribe}
            onExploreProducts={() => setCategoryFilter('all')}
            onOpenCart={() => setCartOpen(true)}
            onOpenStores={() => setStoresOpen(true)}
            onOpenBio={() => switchView('bio')}
            onOpenAdmin={() => openAdmin('brand')}
            onOpenInfo={(type) => setInfoModal(type)}
          />
        </>
      )}

      {/* Overlays & Modals */}
      <SearchModal
        open={searchOpen}
        brandName={siteConfig.brandName}
        logoUrl={siteConfig.logoUrl}
        logoShape={siteConfig.logoShape}
        query={searchQuery}
        products={products}
        onChangeQuery={setSearchQuery}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(p) => setActiveProduct(p)}
      />

      <NavDrawer
        open={menuOpen}
        brandName={siteConfig.brandName}
        logoUrl={siteConfig.logoUrl}
        logoShape={siteConfig.logoShape}
        cartCount={totals.itemCount}
        onClose={() => setMenuOpen(false)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onSelectCategory={openCategory}
        onOpenBio={() => switchView('bio')}
        onOpenAdmin={() => openAdmin('brand')}
      />

      <CartDrawer
        open={cartOpen}
        cart={cart}
        freeShippingThresholdDh={siteConfig.freeShippingThresholdDh}
        standardShippingDh={siteConfig.standardShippingDh}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onExploreProducts={() => setCategoryFilter('all')}
        onCompleteOrder={handleCompleteOrder}
      />

      <ProductModal
        product={activeProduct}
        brandName={siteConfig.brandName}
        whatsappNumber={siteConfig.whatsappNumber}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CategoryShelfModal
        activeFilter={categoryFilter}
        products={products}
        onClose={() => setCategoryFilter(null)}
        onSelectProduct={(p) => setActiveProduct(p)}
        onQuickAdd={(p) => handleAddToCart(p)}
      />

      <StoresModal
        open={storesOpen}
        brandName={siteConfig.brandName}
        stores={siteConfig.stores}
        onClose={() => setStoresOpen(false)}
      />

      <InfoModal
        type={infoModal}
        brandName={siteConfig.brandName}
        freeShippingThresholdDh={siteConfig.freeShippingThresholdDh}
        standardShippingDh={siteConfig.standardShippingDh}
        onClose={() => setInfoModal(null)}
      />

      <AdminPinModal
        open={pinModalOpen}
        storedPin={adminPin}
        brandName={siteConfig.brandName}
        onClose={() => setPinModalOpen(false)}
        onSuccess={() => {
          setPinModalOpen(false);
          setEditorOpen(true);
        }}
      />

      <AdminEditorModal
        open={editorOpen}
        initialTab={editorInitialTab}
        config={siteConfig}
        products={products}
        onClose={() => setEditorOpen(false)}
        onSaveConfig={handleSaveConfig}
        onSaveProducts={setProducts}
        onChangePin={(next) => {
          setAdminPin(next);
          showToast('Code d’accès mis à jour');
        }}
        onResetAll={handleResetAll}
      />

      {/* Crisp non-intrusive toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-[#0A1D37] text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-[0_12px_28px_rgba(10,29,55,0.28)] flex items-center gap-2 whitespace-nowrap animate-fone-modal"
        >
          <Check className="w-3.5 h-3.5 text-[#FF6B00] shrink-0" strokeWidth={3} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
