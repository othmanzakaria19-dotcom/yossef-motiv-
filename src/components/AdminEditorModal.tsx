import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  ImagePlus,
  KeyRound,
  MapPin,
  Package,
  Phone,
  Plus,
  RotateCcw,
  Save,
  Search,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type {
  AdminTab,
  BioAiSuggestion,
  BioLinkDescriptions,
  CaseSeries,
  CategoryId,
  Product,
  SiteConfig,
  StoreLocation,
} from '../types';
import { CATEGORIES } from '../data/catalog';
import {
  createDraftProduct,
  formatPriceDh,
  isSafeImageUrl,
  normalizeText,
  parseCommaList,
  parseLineList,
  validatePinChange,
} from '../utils/storeLogic';
import { BrandMark } from './BrandMark';
import { ProductMedia } from './StudioArt';
import { BioAiPanel } from './BioAiPanel';

interface AdminEditorModalProps {
  open: boolean;
  initialTab?: AdminTab;
  config: SiteConfig;
  products: Product[];
  onClose: () => void;
  onSaveConfig: (next: SiteConfig) => void;
  onSaveProducts: (next: Product[]) => void;
  onChangePin: (nextPin: string) => void;
  onResetAll: () => void;
}

const TABS: Array<{ id: AdminTab; label: string; icon: React.ReactNode }> = [
  { id: 'brand', label: 'Logo & Nom', icon: <ImagePlus className="w-4 h-4" /> },
  { id: 'products', label: 'Produits', icon: <Package className="w-4 h-4" /> },
  { id: 'bio', label: 'Bio & IA', icon: <Sparkles className="w-4 h-4" /> },
  { id: 'contact', label: 'Infos & Contact', icon: <Phone className="w-4 h-4" /> },
  { id: 'stores', label: 'Magasins', icon: <MapPin className="w-4 h-4" /> },
  { id: 'security', label: 'Code & Textes', icon: <KeyRound className="w-4 h-4" /> },
];

const SERIES_OPTIONS: Array<{ value: CaseSeries; label: string }> = [
  { value: '18', label: 'iPhone 18 Series (À la une)' },
  { value: '17', label: '17 SÉRIE' },
  { value: '16', label: '16 SÉRIE' },
  { value: '15', label: '15 SÉRIE' },
];

const BIO_LINK_FIELDS: Array<{ key: keyof BioLinkDescriptions; label: string }> = [
  { key: 'nouveautes', label: 'Nouveautés' },
  { key: 'coques', label: 'Coques' },
  { key: 'audio', label: 'Audio' },
  { key: 'whatsapp', label: 'WhatsApp' },
  { key: 'magasins', label: 'Nos magasins' },
  { key: 'visiter', label: 'Visiter la boutique' },
];

function readFileAsResizedDataUrl(
  file: File,
  maxSize: number,
  preserveTransparency: boolean
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Impossible de lire le fichier.'));
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (file.type === 'image/svg+xml' || !result) {
        resolve(result);
        return;
      }
      const img = new Image();
      img.onerror = () => resolve(result);
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const out = preserveTransparency
          ? canvas.toDataURL('image/png')
          : canvas.toDataURL('image/jpeg', 0.85);
        resolve(out);
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

export const AdminEditorModal: React.FC<AdminEditorModalProps> = ({
  open,
  initialTab = 'brand',
  config,
  products,
  onClose,
  onSaveConfig,
  onSaveProducts,
  onChangePin,
  onResetAll,
}) => {
  const [tab, setTab] = useState<AdminTab>(initialTab);
  const [draftConfig, setDraftConfig] = useState<SiteConfig>(config);
  const [draftProducts, setDraftProducts] = useState<Product[]>(products);
  const [announcementsText, setAnnouncementsText] = useState('');
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [specsText, setSpecsText] = useState('');
  const [optionsText, setOptionsText] = useState('');
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState<CategoryId | 'all'>('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [pinMessage, setPinMessage] = useState<{ type: 'error' | 'ok'; text: string } | null>(null);
  const [uploadError, setUploadError] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [copiedBio, setCopiedBio] = useState(false);

  useEffect(() => {
    if (!open) return;
    setTab(initialTab);
    setDraftConfig(config);
    setDraftProducts(products);
    setAnnouncementsText(config.announcements.join('\n'));
    setEditingProductId(null);
    setProductSearch('');
    setProductCategoryFilter('all');
    setConfirmDeleteId(null);
    setNewPin('');
    setConfirmPin('');
    setPinMessage(null);
    setUploadError('');
    setConfirmReset(false);
    setCopiedBio(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, initialTab, config, products, onClose]);

  const editingProduct = draftProducts.find((p) => p.id === editingProductId) ?? null;

  useEffect(() => {
    if (editingProduct) {
      setSpecsText(editingProduct.specs.join('\n'));
      setOptionsText(editingProduct.options.join(', '));
    }
  }, [editingProductId]); // eslint-disable-line react-hooks/exhaustive-deps

  const filteredProducts = useMemo(() => {
    const q = normalizeText(productSearch);
    return draftProducts.filter((item) => {
      if (productCategoryFilter !== 'all' && item.category !== productCategoryFilter) {
        return false;
      }
      if (!q) return true;
      const hay = normalizeText(
        [item.name, item.shortLabel ?? '', item.category, item.description, ...item.specs].join(' ')
      );
      return hay.includes(q);
    });
  }, [draftProducts, productSearch, productCategoryFilter]);

  if (!open) return null;

  const updateProduct = (id: string, patch: Partial<Product>) => {
    setDraftProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  const handleSelectProductToEdit = (product: Product) => {
    setEditingProductId(product.id);
    setSpecsText(product.specs.join('\n'));
    setOptionsText(product.options.join(', '));
    setConfirmDeleteId(null);
  };

  const handleAddProduct = () => {
    const defaultCategory: CategoryId =
      productCategoryFilter === 'all' ? 'audio' : productCategoryFilter;
    const newProduct = createDraftProduct(defaultCategory);
    setDraftProducts((prev) => [newProduct, ...prev]);
    setEditingProductId(newProduct.id);
    setSpecsText(newProduct.specs.join('\n'));
    setOptionsText(newProduct.options.join(', '));
    setConfirmDeleteId(null);
  };

  const handleDeleteProduct = (id: string) => {
    setDraftProducts((prev) => prev.filter((p) => p.id !== id));
    if (editingProductId === id) {
      setEditingProductId(null);
    }
    setConfirmDeleteId(null);
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    if (!file.type.startsWith('image/')) {
      setUploadError('Veuillez sélectionner une image (PNG, JPG, WebP ou SVG).');
      return;
    }
    try {
      const dataUrl = await readFileAsResizedDataUrl(file, 420, true);
      setDraftConfig((prev) => ({ ...prev, logoUrl: dataUrl }));
    } catch {
      setUploadError('Erreur lors du chargement du logo.');
    }
    e.target.value = '';
  };

  const handleProductImageUpload = async (
    productId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    try {
      const dataUrl = await readFileAsResizedDataUrl(file, 720, false);
      updateProduct(productId, { image: dataUrl });
    } catch {
      // Ignore invalid image file
    }
    e.target.value = '';
  };

  const handleApplyBioAiAll = (suggestion: BioAiSuggestion) => {
    setDraftConfig((prev) => ({
      ...prev,
      welcomeTitle: suggestion.welcomeTitle || prev.welcomeTitle,
      welcomeSubtitle: suggestion.welcomeSubtitle || prev.welcomeSubtitle,
      bioAbout: suggestion.bioAbout || prev.bioAbout,
      instagramBio: suggestion.instagramBio || prev.instagramBio,
      bioLinkDescriptions: {
        nouveautes: suggestion.linkDescriptions?.nouveautes || prev.bioLinkDescriptions.nouveautes,
        coques: suggestion.linkDescriptions?.coques || prev.bioLinkDescriptions.coques,
        audio: suggestion.linkDescriptions?.audio || prev.bioLinkDescriptions.audio,
        whatsapp: suggestion.linkDescriptions?.whatsapp || prev.bioLinkDescriptions.whatsapp,
        magasins: suggestion.linkDescriptions?.magasins || prev.bioLinkDescriptions.magasins,
        visiter: suggestion.linkDescriptions?.visiter || prev.bioLinkDescriptions.visiter,
      },
    }));
  };

  const handleCopyIgBio = async () => {
    if (!draftConfig.instagramBio) return;
    try {
      await navigator.clipboard.writeText(draftConfig.instagramBio);
      setCopiedBio(true);
      window.setTimeout(() => setCopiedBio(false), 2000);
    } catch {
      setCopiedBio(false);
    }
  };

  const handleSaveAll = () => {
    const parsedAnnouncements = announcementsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const sanitizedProducts = draftProducts.map((p) => {
      const safeImage = p.image && isSafeImageUrl(p.image) ? p.image.trim() : undefined;
      return {
        ...p,
        name: p.name.trim() || 'Produit sans nom',
        priceDh: Math.max(0, Number(p.priceDh) || 0),
        image: safeImage,
        options: p.options.length > 0 ? p.options : ['Standard'],
        specs: p.specs.filter(Boolean),
      };
    });

    onSaveConfig({
      ...draftConfig,
      brandName: draftConfig.brandName.trim() || 'YOUSSEF MOTIV',
      logoUrl: draftConfig.logoUrl && isSafeImageUrl(draftConfig.logoUrl) ? draftConfig.logoUrl : null,
      welcomeTitle: draftConfig.welcomeTitle.trim() || `Bienvenue chez ${draftConfig.brandName.trim() || 'YOUSSEF MOTIV'}`,
      announcements:
        parsedAnnouncements.length > 0 ? parsedAnnouncements : config.announcements,
      freeShippingThresholdDh: Math.max(0, Number(draftConfig.freeShippingThresholdDh) || 0),
      standardShippingDh: Math.max(0, Number(draftConfig.standardShippingDh) || 0),
    });
    onSaveProducts(sanitizedProducts);
    onClose();
  };

  const handleUpdatePin = () => {
    const result = validatePinChange(newPin, confirmPin);
    if (!result.valid) {
      setPinMessage({ type: 'error', text: result.error ?? 'Code invalide.' });
      return;
    }
    onChangePin(newPin.trim());
    setNewPin('');
    setConfirmPin('');
    setPinMessage({ type: 'ok', text: 'Nouveau code d’accès enregistré.' });
  };

  const handleAddStore = () => {
    const newStore: StoreLocation = {
      id: `store-${Date.now()}`,
      city: 'Nouvelle ville',
      district: 'Centre',
      address: 'Adresse du magasin',
      hours: 'Lun – Sam : 10h00 – 20h00',
      phone: draftConfig.whatsappNumber,
    };
    setDraftConfig((prev) => ({ ...prev, stores: [...prev.stores, newStore] }));
  };

  const categoryLabelById = (catId: CategoryId) =>
    CATEGORIES.find((c) => c.id === catId)?.label ?? catId;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Éditeur de la boutique"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-5 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl h-[92vh] sm:h-[88vh] bg-[#F5F5F7] rounded-t-[28px] sm:rounded-[28px] shadow-[0_24px_70px_rgba(0,0,0,0.3)] flex flex-col overflow-hidden animate-fone-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-white px-5 sm:px-6 py-4 border-b border-[#E6E8EC] flex items-center justify-between gap-4">
          <div>
            <h2 className="text-[18px] sm:text-[20px] font-extrabold tracking-[-0.02em] text-[#0A1D37]">
              Modifier la boutique
            </h2>
            <p className="text-xs text-[#667085]">
              Ajoutez/supprimez des produits, modifiez les informations et générez votre Bio avec l’IA.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer l’éditeur"
            className="w-9 h-9 rounded-full hover:bg-[#F5F5F7] flex items-center justify-center text-[#0A1D37] shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="bg-white px-4 sm:px-6 py-2.5 border-b border-[#E6E8EC] flex items-center gap-1.5 overflow-x-auto">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-[12px] text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[#0A1D37] text-white'
                    : 'text-[#475467] hover:bg-[#F5F5F7] hover:text-[#0A1D37]'
                }`}
              >
                {t.icon}
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {tab === 'brand' && (
            <div className="space-y-5 max-w-2xl">
              <div className="bg-white rounded-[22px] p-5 border border-black/[0.04] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#667085] mb-2">
                    Aperçu du logo
                  </p>
                  <BrandMark
                    brandName={draftConfig.brandName || 'YOUSSEF MOTIV'}
                    logoUrl={draftConfig.logoUrl}
                    logoShape={draftConfig.logoShape}
                    size="md"
                  />
                </div>
                <div className="bg-[#0A1D37] rounded-full w-20 h-20 flex items-center justify-center p-2 overflow-hidden shrink-0">
                  {draftConfig.logoUrl && isSafeImageUrl(draftConfig.logoUrl) ? (
                    <BrandMark
                      brandName={draftConfig.brandName || 'YM'}
                      logoUrl={draftConfig.logoUrl}
                      logoShape={draftConfig.logoShape}
                      inverted
                      size="sm"
                      hideTextWithLogo
                    />
                  ) : (
                    <BrandMark
                      brandName={(draftConfig.brandName || 'YM')
                        .split(/\s+/)
                        .filter(Boolean)
                        .map((w) => w[0])
                        .join('')
                        .slice(0, 3)
                        .toUpperCase()}
                      inverted
                      size="sm"
                    />
                  )}
                </div>
              </div>

              <div className="bg-white rounded-[22px] p-5 border border-black/[0.04] space-y-4">
                <div>
                  <label htmlFor="cfg-brand-name" className="block text-xs font-bold text-[#0A1D37] mb-1.5">
                    Nom de la marque
                  </label>
                  <input
                    id="cfg-brand-name"
                    type="text"
                    value={draftConfig.brandName}
                    onChange={(e) => setDraftConfig({ ...draftConfig, brandName: e.target.value })}
                    className="w-full h-11 px-4 rounded-[12px] border border-[#E6E8EC] text-sm font-semibold text-[#0A1D37] outline-none focus:border-[#0A1D37]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0A1D37] mb-2">
                    Logo personnalisé (importer une image ou lien URL)
                  </label>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[12px] bg-[#FF6B00] hover:bg-[#E85E00] text-white text-xs font-bold cursor-pointer transition-colors">
                      <Upload className="w-4 h-4" />
                      <span>Importer mon logo</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="sr-only"
                      />
                    </label>

                    {draftConfig.logoUrl && (
                      <button
                        type="button"
                        onClick={() => setDraftConfig({ ...draftConfig, logoUrl: null })}
                        className="px-4 py-2.5 rounded-[12px] border border-[#E6E8EC] text-xs font-semibold text-[#475467] hover:text-red-600 hover:border-red-200 transition-colors"
                      >
                        Remettre l’icône par défaut
                      </button>
                    )}
                  </div>
                  {uploadError && <p className="mt-1.5 text-xs text-red-600">{uploadError}</p>}

                  <input
                    type="url"
                    value={draftConfig.logoUrl?.startsWith('data:') ? '' : draftConfig.logoUrl ?? ''}
                    onChange={(e) =>
                      setDraftConfig({
                        ...draftConfig,
                        logoUrl: e.target.value.trim() || null,
                      })
                    }
                    placeholder="Ou coller un lien d’image (https://...)"
                    className="mt-2.5 w-full h-11 px-4 rounded-[12px] border border-[#E6E8EC] text-sm text-[#0A1D37] outline-none focus:border-[#0A1D37]"
                  />
                </div>

                <div>
                  <p className="text-xs font-bold text-[#0A1D37] mb-2">Forme du logo</p>
                  <div className="flex gap-2">
                    {(
                      [
                        { id: 'rounded', label: 'Arrondi' },
                        { id: 'circle', label: 'Cercle' },
                        { id: 'auto', label: 'Libre' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setDraftConfig({ ...draftConfig, logoShape: opt.id })}
                        className={`px-3.5 py-2 rounded-[10px] text-xs font-semibold transition-colors ${
                          draftConfig.logoShape === opt.id
                            ? 'bg-[#0A1D37] text-white'
                            : 'bg-[#F5F5F7] text-[#0A1D37] hover:bg-[#E6E8EC]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="cfg-website" className="block text-xs font-bold text-[#0A1D37] mb-1.5">
                    Nom du site affiché
                  </label>
                  <input
                    id="cfg-website"
                    type="text"
                    value={draftConfig.websiteLabel}
                    onChange={(e) =>
                      setDraftConfig({ ...draftConfig, websiteLabel: e.target.value })
                    }
                    className="w-full h-11 px-4 rounded-[12px] border border-[#E6E8EC] text-sm text-[#0A1D37] outline-none focus:border-[#0A1D37]"
                  />
                </div>
              </div>
            </div>
          )}

          {tab === 'products' && (
            <div className="space-y-4">
              {/* Top Toolbar: Count + Search + Filter + Add */}
              <div className="bg-white rounded-[20px] p-3.5 border border-black/[0.04] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-extrabold text-[#0A1D37]">
                      Catalogue ({draftProducts.length} produits)
                    </p>
                    <p className="text-[11px] text-[#667085]">
                      Ajoutez, modifiez les informations complètes ou supprimez n’importe quel produit.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddProduct}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FF6B00] hover:bg-[#E85E00] text-white text-xs font-bold transition-colors shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Ajouter un produit</span>
                  </button>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-[#98A2B3] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                      placeholder="Rechercher un produit..."
                      className="w-full h-10 pl-9 pr-3 rounded-[12px] border border-[#E6E8EC] text-xs text-[#0A1D37] outline-none focus:border-[#0A1D37]"
                    />
                  </div>
                  <select
                    aria-label="Filtrer par catégorie"
                    value={productCategoryFilter}
                    onChange={(e) =>
                      setProductCategoryFilter(e.target.value as CategoryId | 'all')
                    }
                    className="h-10 px-3 rounded-[12px] border border-[#E6E8EC] text-xs font-semibold text-[#0A1D37] bg-white outline-none focus:border-[#0A1D37]"
                  >
                    <option value="all">Toutes les catégories</option>
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Active Product Editor */}
              {editingProduct && (
                <div className="bg-white rounded-[22px] p-5 border-2 border-[#FF6B00]/40 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F0F2F5]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-12 rounded-[12px] bg-[#ECEFF3] overflow-hidden shrink-0 flex items-center justify-center">
                        <ProductMedia
                          image={editingProduct.image}
                          art={editingProduct.art}
                          alt={editingProduct.name}
                          className={
                            editingProduct.image
                              ? 'w-full h-full object-cover'
                              : 'w-full h-full object-contain'
                          }
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-extrabold text-[#0A1D37] truncate">
                          {editingProduct.name}
                        </h3>
                        <p className="text-[11px] text-[#667085]">
                          {categoryLabelById(editingProduct.category)} · {formatPriceDh(editingProduct.priceDh)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleDeleteProduct(editingProduct.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[10px] border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Supprimer</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingProductId(null)}
                        className="px-3 py-1.5 rounded-[10px] bg-[#0A1D37] text-white text-xs font-bold"
                      >
                        Terminer
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-bold text-[#0A1D37] mb-1">
                        Nom du produit
                      </label>
                      <input
                        type="text"
                        value={editingProduct.name}
                        onChange={(e) =>
                          updateProduct(editingProduct.id, { name: e.target.value })
                        }
                        className="w-full h-10 px-3.5 rounded-[12px] border border-[#E6E8EC] text-sm text-[#0A1D37] outline-none focus:border-[#0A1D37]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0A1D37] mb-1">
                        Prix (Dh)
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={editingProduct.priceDh}
                        onChange={(e) =>
                          updateProduct(editingProduct.id, { priceDh: Number(e.target.value) })
                        }
                        className="w-full h-10 px-3.5 rounded-[12px] border border-[#E6E8EC] text-sm text-[#0A1D37] tabular-nums outline-none focus:border-[#0A1D37]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0A1D37] mb-1">
                        Catégorie
                      </label>
                      <select
                        value={editingProduct.category}
                        onChange={(e) => {
                          const nextCat = e.target.value as CategoryId;
                          updateProduct(editingProduct.id, {
                            category: nextCat,
                            series:
                              nextCat === 'coques'
                                ? editingProduct.series ?? '17'
                                : undefined,
                          });
                        }}
                        className="w-full h-10 px-3 rounded-[12px] border border-[#E6E8EC] text-sm text-[#0A1D37] bg-white outline-none focus:border-[#0A1D37]"
                      >
                        {CATEGORIES.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    {editingProduct.category === 'coques' ? (
                      <div>
                        <label className="block text-xs font-bold text-[#0A1D37] mb-1">
                          Série iPhone
                        </label>
                        <select
                          value={editingProduct.series ?? '17'}
                          onChange={(e) =>
                            updateProduct(editingProduct.id, {
                              series: e.target.value as CaseSeries,
                            })
                          }
                          className="w-full h-10 px-3 rounded-[12px] border border-[#E6E8EC] text-sm text-[#0A1D37] bg-white outline-none focus:border-[#0A1D37]"
                        >
                          {SERIES_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    ) : (
                      <div>
                        <label className="block text-xs font-bold text-[#0A1D37] mb-1">
                          Étiquette courte
                        </label>
                        <input
                          type="text"
                          value={editingProduct.shortLabel ?? ''}
                          onChange={(e) =>
                            updateProduct(editingProduct.id, { shortLabel: e.target.value })
                          }
                          placeholder="Ex. PRO MAX"
                          className="w-full h-10 px-3.5 rounded-[12px] border border-[#E6E8EC] text-sm text-[#0A1D37] outline-none focus:border-[#0A1D37]"
                        />
                      </div>
                    )}
                  </div>

                  {editingProduct.category === 'coques' && (
                    <div>
                      <label className="block text-xs font-bold text-[#0A1D37] mb-1">
                        Étiquette courte sur la carte
                      </label>
                      <input
                        type="text"
                        value={editingProduct.shortLabel ?? ''}
                        onChange={(e) =>
                          updateProduct(editingProduct.id, { shortLabel: e.target.value })
                        }
                        placeholder="Ex. 17 PRO MAX"
                        className="w-full h-10 px-3.5 rounded-[12px] border border-[#E6E8EC] text-sm text-[#0A1D37] outline-none focus:border-[#0A1D37]"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-[#0A1D37] mb-1">
                      Description & Informations du produit
                    </label>
                    <textarea
                      rows={3}
                      value={editingProduct.description}
                      onChange={(e) =>
                        updateProduct(editingProduct.id, { description: e.target.value })
                      }
                      placeholder="Décrivez les avantages, matières et compatibilité du produit..."
                      className="w-full p-3 rounded-[12px] border border-[#E6E8EC] text-sm text-[#0A1D37] outline-none focus:border-[#0A1D37]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-bold text-[#0A1D37] mb-1">
                        Caractéristiques / Infos (1 par ligne)
                      </label>
                      <textarea
                        rows={3}
                        value={specsText}
                        onChange={(e) => {
                          setSpecsText(e.target.value);
                          updateProduct(editingProduct.id, {
                            specs: parseLineList(e.target.value),
                          });
                        }}
                        placeholder={'Ex.\nCompatible MagSafe\nGarantie 6 mois'}
                        className="w-full p-3 rounded-[12px] border border-[#E6E8EC] text-xs text-[#0A1D37] outline-none focus:border-[#0A1D37]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0A1D37] mb-1">
                        Options / Couleurs / Modèles (séparés par des virgules)
                      </label>
                      <textarea
                        rows={3}
                        value={optionsText}
                        onChange={(e) => {
                          setOptionsText(e.target.value);
                          updateProduct(editingProduct.id, {
                            options: parseCommaList(e.target.value),
                          });
                        }}
                        placeholder="Ex. Noir Mat, Blanc, Orange"
                        className="w-full p-3 rounded-[12px] border border-[#E6E8EC] text-xs text-[#0A1D37] outline-none focus:border-[#0A1D37]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-[#0A1D37]">
                      Image du produit
                    </label>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[10px] bg-[#F5F5F7] hover:bg-[#E6E8EC] text-xs font-bold text-[#0A1D37] cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Importer une photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleProductImageUpload(editingProduct.id, e)}
                          className="sr-only"
                        />
                      </label>
                      {editingProduct.image && (
                        <button
                          type="button"
                          onClick={() => updateProduct(editingProduct.id, { image: undefined })}
                          className="px-3 py-2 rounded-[10px] border border-[#E6E8EC] text-xs font-semibold text-[#475467] hover:text-red-600"
                        >
                          Retirer l’image
                        </button>
                      )}
                    </div>
                    <input
                      type="url"
                      value={
                        editingProduct.image?.startsWith('data:') ? '' : editingProduct.image ?? ''
                      }
                      onChange={(e) =>
                        updateProduct(editingProduct.id, {
                          image: e.target.value.trim() || undefined,
                        })
                      }
                      placeholder="Ou coller un lien d’image (https://...)"
                      className="w-full h-10 px-3.5 rounded-[12px] border border-[#E6E8EC] text-xs text-[#0A1D37] outline-none focus:border-[#0A1D37]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-5 pt-1">
                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0A1D37] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editingProduct.inStock}
                        onChange={(e) =>
                          updateProduct(editingProduct.id, { inStock: e.target.checked })
                        }
                      />
                      <span>En stock</span>
                    </label>
                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0A1D37] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(editingProduct.isNew)}
                        onChange={(e) =>
                          updateProduct(editingProduct.id, { isNew: e.target.checked })
                        }
                      />
                      <span>Badge Nouveau</span>
                    </label>
                    {editingProduct.category === 'coques' && (
                      <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0A1D37] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(editingProduct.isFeatured)}
                          onChange={(e) =>
                            updateProduct(editingProduct.id, { isFeatured: e.target.checked })
                          }
                        />
                        <span>Mis en avant (Grande carte Coques)</span>
                      </label>
                    )}
                  </div>
                </div>
              )}

              {/* Products List */}
              {filteredProducts.length === 0 ? (
                <div className="bg-white rounded-[20px] p-8 text-center border border-black/[0.04]">
                  <p className="text-sm font-bold text-[#0A1D37]">Aucun produit trouvé</p>
                  <p className="mt-1 text-xs text-[#667085]">
                    Cliquez sur « Ajouter un produit » pour créer votre premier article.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {filteredProducts.map((item) => {
                    const isDeleting = confirmDeleteId === item.id;
                    return (
                      <div
                        key={item.id}
                        className="bg-white rounded-[18px] p-3 border border-black/[0.04] flex items-center gap-3"
                      >
                        <div className="w-14 h-14 rounded-[12px] bg-[#ECEFF3] overflow-hidden shrink-0 flex items-center justify-center">
                          <ProductMedia
                            image={item.image}
                            art={item.art}
                            alt={item.name}
                            className={
                              item.image
                                ? 'w-full h-full object-cover'
                                : 'w-full h-full object-contain'
                            }
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[13px] font-bold text-[#0A1D37] truncate">
                            {item.name}
                          </p>
                          <p className="text-[11px] text-[#667085] truncate">
                            {categoryLabelById(item.category)}
                            {item.series ? ` · Série ${item.series}` : ''} ·{' '}
                            <span className="font-semibold text-[#0A1D37] tabular-nums">
                              {formatPriceDh(item.priceDh)}
                            </span>
                            {!item.inStock ? ' · Rupture' : ''}
                          </p>
                          <p className="text-[11px] text-[#98A2B3] truncate mt-0.5">
                            {item.description}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          {isDeleting ? (
                            <>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="px-2 py-1.5 rounded-[8px] text-[10px] font-semibold text-[#667085] hover:bg-[#F5F5F7]"
                              >
                                Non
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteProduct(item.id)}
                                className="px-2.5 py-1.5 rounded-[8px] bg-red-600 text-white text-[10px] font-bold"
                              >
                                Oui
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={() => handleSelectProductToEdit(item)}
                                className="px-2.5 py-1.5 rounded-[9px] bg-[#F5F5F7] hover:bg-[#0A1D37] hover:text-white text-[11px] font-bold text-[#0A1D37] transition-colors"
                              >
                                Modifier
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(item.id)}
                                aria-label={`Supprimer ${item.name}`}
                                className="p-1.5 rounded-[9px] text-[#98A2B3] hover:text-red-600 hover:bg-red-50 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {tab === 'bio' && (
            <div className="space-y-5 max-w-2xl">
              <BioAiPanel
                config={draftConfig}
                onApplyAll={handleApplyBioAiAll}
                onApplyInstagramOnly={(instagramBio) =>
                  setDraftConfig((prev) => ({ ...prev, instagramBio }))
                }
              />

              <div className="bg-white rounded-[22px] p-5 border border-black/[0.04] space-y-4">
                <h3 className="text-sm font-extrabold text-[#0A1D37]">
                  Informations affichées sur la page Bio
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="bio-title" className="block text-xs font-bold text-[#0A1D37] mb-1.5">
                      Titre d’accueil
                    </label>
                    <input
                      id="bio-title"
                      type="text"
                      value={draftConfig.welcomeTitle}
                      onChange={(e) =>
                        setDraftConfig({ ...draftConfig, welcomeTitle: e.target.value })
                      }
                      className="w-full h-11 px-4 rounded-[12px] border border-[#E6E8EC] text-sm text-[#0A1D37] outline-none focus:border-[#0A1D37]"
                    />
                  </div>
                  <div>
                    <label htmlFor="bio-subtitle" className="block text-xs font-bold text-[#0A1D37] mb-1.5">
                      Sous-titre
                    </label>
                    <input
                      id="bio-subtitle"
                      type="text"
                      value={draftConfig.welcomeSubtitle}
                      onChange={(e) =>
                        setDraftConfig({ ...draftConfig, welcomeSubtitle: e.target.value })
                      }
                      className="w-full h-11 px-4 rounded-[12px] border border-[#E6E8EC] text-sm text-[#0A1D37] outline-none focus:border-[#0A1D37]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="bio-about" className="block text-xs font-bold text-[#0A1D37] mb-1.5">
                    Bloc « Informations / À propos » (page Bio)
                  </label>
                  <textarea
                    id="bio-about"
                    rows={3}
                    value={draftConfig.bioAbout}
                    onChange={(e) =>
                      setDraftConfig({ ...draftConfig, bioAbout: e.target.value })
                    }
                    className="w-full p-3.5 rounded-[12px] border border-[#E6E8EC] text-sm text-[#0A1D37] outline-none focus:border-[#0A1D37]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="bio-ig" className="text-xs font-bold text-[#0A1D37]">
                      Bio Instagram (à copier sur votre profil)
                    </label>
                    <button
                      type="button"
                      onClick={handleCopyIgBio}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#FF6B00] hover:text-[#E85E00]"
                    >
                      {copiedBio ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedBio ? 'Copié' : 'Copier'}</span>
                    </button>
                  </div>
                  <textarea
                    id="bio-ig"
                    rows={4}
                    value={draftConfig.instagramBio}
                    onChange={(e) =>
                      setDraftConfig({ ...draftConfig, instagramBio: e.target.value })
                    }
                    className="w-full p-3.5 rounded-[12px] border border-[#E6E8EC] text-sm text-[#0A1D37] outline-none focus:border-[#0A1D37]"
                  />
                </div>
              </div>

              <div className="bg-white rounded-[22px] p-5 border border-black/[0.04] space-y-3">
                <h3 className="text-sm font-extrabold text-[#0A1D37]">
                  Sous-titres des 6 cartes Link in Bio
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {BIO_LINK_FIELDS.map((field) => (
                    <div key={field.key}>
                      <label className="block text-[11px] font-bold text-[#475467] mb-1">
                        {field.label}
                      </label>
                      <input
                        type="text"
                        value={draftConfig.bioLinkDescriptions[field.key]}
                        onChange={(e) =>
                          setDraftConfig({
                            ...draftConfig,
                            bioLinkDescriptions: {
                              ...draftConfig.bioLinkDescriptions,
                              [field.key]: e.target.value,
                            },
                          })
                        }
                        className="w-full h-10 px-3 rounded-[11px] border border-[#E6E8EC] text-xs text-[#0A1D37] outline-none focus:border-[#0A1D37]"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'contact' && (
            <div className="space-y-4 max-w-2xl bg-white rounded-[22px] p-5 border border-black/[0.04]">
              <div>
                <label htmlFor="cfg-ann" className="block text-xs font-bold text-[#0A1D37] mb-1.5">
                  Messages de la barre défilante (1 par ligne)
                </label>
                <textarea
                  id="cfg-ann"
                  rows={3}
                  value={announcementsText}
                  onChange={(e) => setAnnouncementsText(e.target.value)}
                  className="w-full p-3.5 rounded-[12px] border border-[#E6E8EC] text-sm text-[#0A1D37] outline-none focus:border-[#0A1D37]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cfg-whatsapp" className="block text-xs font-bold text-[#0A1D37] mb-1.5">
                    Numéro WhatsApp
                  </label>
                  <input
                    id="cfg-whatsapp"
                    type="text"
                    value={draftConfig.whatsappNumber}
                    onChange={(e) =>
                      setDraftConfig({ ...draftConfig, whatsappNumber: e.target.value })
                    }
                    className="w-full h-11 px-4 rounded-[12px] border border-[#E6E8EC] text-sm text-[#0A1D37] outline-none focus:border-[#0A1D37]"
                  />
                </div>
                <div>
                  <label htmlFor="cfg-email" className="block text-xs font-bold text-[#0A1D37] mb-1.5">
                    Email de contact
                  </label>
                  <input
                    id="cfg-email"
                    type="email"
                    value={draftConfig.contactEmail}
                    onChange={(e) =>
                      setDraftConfig({ ...draftConfig, contactEmail: e.target.value })
                    }
                    className="w-full h-11 px-4 rounded-[12px] border border-[#E6E8EC] text-sm text-[#0A1D37] outline-none focus:border-[#0A1D37]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cfg-free" className="block text-xs font-bold text-[#0A1D37] mb-1.5">
                    Seuil livraison offerte (Dh)
                  </label>
                  <input
                    id="cfg-free"
                    type="number"
                    min={0}
                    value={draftConfig.freeShippingThresholdDh}
                    onChange={(e) =>
                      setDraftConfig({
                        ...draftConfig,
                        freeShippingThresholdDh: Number(e.target.value),
                      })
                    }
                    className="w-full h-11 px-4 rounded-[12px] border border-[#E6E8EC] text-sm text-[#0A1D37] tabular-nums outline-none focus:border-[#0A1D37]"
                  />
                </div>
                <div>
                  <label htmlFor="cfg-ship" className="block text-xs font-bold text-[#0A1D37] mb-1.5">
                    Frais de livraison standard (Dh)
                  </label>
                  <input
                    id="cfg-ship"
                    type="number"
                    min={0}
                    value={draftConfig.standardShippingDh}
                    onChange={(e) =>
                      setDraftConfig({
                        ...draftConfig,
                        standardShippingDh: Number(e.target.value),
                      })
                    }
                    className="w-full h-11 px-4 rounded-[12px] border border-[#E6E8EC] text-sm text-[#0A1D37] tabular-nums outline-none focus:border-[#0A1D37]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="cfg-ig" className="block text-xs font-bold text-[#0A1D37] mb-1.5">
                    Lien Instagram
                  </label>
                  <input
                    id="cfg-ig"
                    type="url"
                    value={draftConfig.instagramUrl}
                    onChange={(e) =>
                      setDraftConfig({ ...draftConfig, instagramUrl: e.target.value })
                    }
                    className="w-full h-10 px-3 rounded-[12px] border border-[#E6E8EC] text-xs text-[#0A1D37] outline-none focus:border-[#0A1D37]"
                  />
                </div>
                <div>
                  <label htmlFor="cfg-tt" className="block text-xs font-bold text-[#0A1D37] mb-1.5">
                    Lien TikTok
                  </label>
                  <input
                    id="cfg-tt"
                    type="url"
                    value={draftConfig.tiktokUrl}
                    onChange={(e) =>
                      setDraftConfig({ ...draftConfig, tiktokUrl: e.target.value })
                    }
                    className="w-full h-10 px-3 rounded-[12px] border border-[#E6E8EC] text-xs text-[#0A1D37] outline-none focus:border-[#0A1D37]"
                  />
                </div>
                <div>
                  <label htmlFor="cfg-yt" className="block text-xs font-bold text-[#0A1D37] mb-1.5">
                    Lien YouTube
                  </label>
                  <input
                    id="cfg-yt"
                    type="url"
                    value={draftConfig.youtubeUrl}
                    onChange={(e) =>
                      setDraftConfig({ ...draftConfig, youtubeUrl: e.target.value })
                    }
                    className="w-full h-10 px-3 rounded-[12px] border border-[#E6E8EC] text-xs text-[#0A1D37] outline-none focus:border-[#0A1D37]"
                  />
                </div>
              </div>
            </div>
          )}

          {tab === 'stores' && (
            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-[#475467]">
                  Points de vente affichés dans « Nos magasins »
                </p>
                <button
                  type="button"
                  onClick={handleAddStore}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FF6B00] hover:bg-[#E85E00] text-white text-xs font-bold"
                >
                  <Plus className="w-4 h-4" />
                  <span>Ajouter</span>
                </button>
              </div>

              {draftConfig.stores.map((store) => (
                <div
                  key={store.id}
                  className="bg-white rounded-[20px] p-4 border border-black/[0.04] space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-[#0A1D37]">{store.city}</span>
                    {draftConfig.stores.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setDraftConfig((prev) => ({
                            ...prev,
                            stores: prev.stores.filter((s) => s.id !== store.id),
                          }))
                        }
                        aria-label={`Supprimer ${store.city}`}
                        className="text-[#98A2B3] hover:text-red-600 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={store.city}
                      placeholder="Ville"
                      onChange={(e) =>
                        setDraftConfig((prev) => ({
                          ...prev,
                          stores: prev.stores.map((s) =>
                            s.id === store.id ? { ...s, city: e.target.value } : s
                          ),
                        }))
                      }
                      className="h-10 px-3 rounded-[11px] border border-[#E6E8EC] text-xs font-semibold text-[#0A1D37]"
                    />
                    <input
                      type="text"
                      value={store.district}
                      placeholder="Quartier"
                      onChange={(e) =>
                        setDraftConfig((prev) => ({
                          ...prev,
                          stores: prev.stores.map((s) =>
                            s.id === store.id ? { ...s, district: e.target.value } : s
                          ),
                        }))
                      }
                      className="h-10 px-3 rounded-[11px] border border-[#E6E8EC] text-xs text-[#0A1D37]"
                    />
                    <input
                      type="text"
                      value={store.address}
                      placeholder="Adresse"
                      onChange={(e) =>
                        setDraftConfig((prev) => ({
                          ...prev,
                          stores: prev.stores.map((s) =>
                            s.id === store.id ? { ...s, address: e.target.value } : s
                          ),
                        }))
                      }
                      className="h-10 px-3 rounded-[11px] border border-[#E6E8EC] text-xs text-[#0A1D37] sm:col-span-2"
                    />
                    <input
                      type="text"
                      value={store.hours}
                      placeholder="Horaires"
                      onChange={(e) =>
                        setDraftConfig((prev) => ({
                          ...prev,
                          stores: prev.stores.map((s) =>
                            s.id === store.id ? { ...s, hours: e.target.value } : s
                          ),
                        }))
                      }
                      className="h-10 px-3 rounded-[11px] border border-[#E6E8EC] text-xs text-[#0A1D37]"
                    />
                    <input
                      type="text"
                      value={store.phone}
                      placeholder="Téléphone"
                      onChange={(e) =>
                        setDraftConfig((prev) => ({
                          ...prev,
                          stores: prev.stores.map((s) =>
                            s.id === store.id ? { ...s, phone: e.target.value } : s
                          ),
                        }))
                      }
                      className="h-10 px-3 rounded-[11px] border border-[#E6E8EC] text-xs text-[#0A1D37]"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'security' && (
            <div className="space-y-5 max-w-2xl">
              <div className="bg-white rounded-[22px] p-5 border border-black/[0.04] space-y-4">
                <h3 className="text-sm font-extrabold text-[#0A1D37]">Textes du pied de page</h3>
                <div>
                  <label htmlFor="cfg-help" className="block text-xs font-bold text-[#0A1D37] mb-1">
                    Aide & Contact
                  </label>
                  <input
                    id="cfg-help"
                    type="text"
                    value={draftConfig.helpNote}
                    onChange={(e) => setDraftConfig({ ...draftConfig, helpNote: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-[12px] border border-[#E6E8EC] text-sm text-[#0A1D37]"
                  />
                </div>
                <div>
                  <label htmlFor="cfg-info" className="block text-xs font-bold text-[#0A1D37] mb-1">
                    Informations
                  </label>
                  <textarea
                    id="cfg-info"
                    rows={2}
                    value={draftConfig.infoText}
                    onChange={(e) => setDraftConfig({ ...draftConfig, infoText: e.target.value })}
                    className="w-full p-3 rounded-[12px] border border-[#E6E8EC] text-sm text-[#0A1D37]"
                  />
                </div>
                <div>
                  <label htmlFor="cfg-about" className="block text-xs font-bold text-[#0A1D37] mb-1">
                    À propos
                  </label>
                  <textarea
                    id="cfg-about"
                    rows={2}
                    value={draftConfig.aboutText}
                    onChange={(e) => setDraftConfig({ ...draftConfig, aboutText: e.target.value })}
                    className="w-full p-3 rounded-[12px] border border-[#E6E8EC] text-sm text-[#0A1D37]"
                  />
                </div>
                <div>
                  <label htmlFor="cfg-copy" className="block text-xs font-bold text-[#0A1D37] mb-1">
                    Copyright
                  </label>
                  <input
                    id="cfg-copy"
                    type="text"
                    value={draftConfig.copyrightText}
                    onChange={(e) =>
                      setDraftConfig({ ...draftConfig, copyrightText: e.target.value })
                    }
                    className="w-full h-10 px-3.5 rounded-[12px] border border-[#E6E8EC] text-sm text-[#0A1D37]"
                  />
                </div>
              </div>

              <div className="bg-white rounded-[22px] p-5 border border-black/[0.04] space-y-3">
                <h3 className="text-sm font-extrabold text-[#0A1D37]">Changer le code d’accès</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="password"
                    inputMode="numeric"
                    value={newPin}
                    onChange={(e) => setNewPin(e.target.value)}
                    placeholder="Nouveau code (min 4)"
                    className="h-11 px-4 rounded-[12px] border border-[#E6E8EC] text-sm text-[#0A1D37]"
                  />
                  <input
                    type="password"
                    inputMode="numeric"
                    value={confirmPin}
                    onChange={(e) => setConfirmPin(e.target.value)}
                    placeholder="Confirmer le code"
                    className="h-11 px-4 rounded-[12px] border border-[#E6E8EC] text-sm text-[#0A1D37]"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleUpdatePin}
                  className="px-5 py-2.5 rounded-full bg-[#0A1D37] hover:bg-[#132C52] text-white text-xs font-bold transition-colors"
                >
                  Mettre à jour le code
                </button>
                {pinMessage && (
                  <p
                    className={`text-xs font-semibold ${
                      pinMessage.type === 'ok' ? 'text-emerald-700' : 'text-red-600'
                    }`}
                  >
                    {pinMessage.text}
                  </p>
                )}
              </div>

              <div className="bg-white rounded-[22px] p-5 border border-red-100 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-[#0A1D37]">Réinitialiser la boutique</p>
                  <p className="text-xs text-[#667085]">
                    Restaure le logo, les textes, le Bio et les produits par défaut.
                  </p>
                </div>
                {confirmReset ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-3 py-2 rounded-full text-xs font-semibold text-[#667085]"
                    >
                      Annuler
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onResetAll();
                        onClose();
                      }}
                      className="px-4 py-2 rounded-full bg-red-600 text-white text-xs font-bold"
                    >
                      Confirmer
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Réinitialiser</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Save footer */}
        <div className="bg-white px-5 sm:px-6 py-4 border-t border-[#E6E8EC] flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full text-xs font-semibold text-[#475467] hover:bg-[#F5F5F7] transition-colors"
          >
            Annuler
          </button>
          <button
            type="button"
            onClick={handleSaveAll}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#FF6B00] hover:bg-[#E85E00] text-white text-sm font-bold transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>Enregistrer</span>
          </button>
        </div>
      </div>
    </div>
  );
};
