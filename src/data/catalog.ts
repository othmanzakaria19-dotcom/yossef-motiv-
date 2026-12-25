import type { CategoryMeta, Product, SiteConfig, StoreLocation } from '../types';

export const DEFAULT_ADMIN_PIN = '1234';

export const HERO_IMAGES = {
  earbuds: '/src/assets/images/hero_earbuds_editorial_1798154081682.jpg',
  caseFeatured: '/src/assets/images/case_iphone_burgundy_1798154082553.jpg',
  caseOrange: '/src/assets/images/case_iphone_orange_1798154082973.jpg',
  caseBrown: '/src/assets/images/case_iphone_brown_1798154083536.jpg',
  earbudsNoir: '/src/assets/images/earbuds_qcy_noir_1798154084011.jpg',
  earbudsBlanc: '/src/assets/images/earbuds_qcy_blanc_1798154084424.jpg',
};

export const STORE_LOCATIONS: StoreLocation[] = [
  {
    id: 'store-casablanca',
    city: 'Casablanca',
    district: 'Maârif',
    address: 'Angle Rue Jean Jaurès & Bd Massira Al Khadra',
    hours: 'Lun – Sam : 10h00 – 20h30',
    phone: '+212 6 61 00 00 01',
  },
  {
    id: 'store-berkane',
    city: 'Berkane',
    district: 'Centre-ville',
    address: 'Avenue Mohammed V, Immeuble Atlas, N°14',
    hours: 'Lun – Sam : 10h00 – 20h00',
    phone: '+212 6 61 00 00 02',
  },
];

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  brandName: 'YOUSSEF MOTIV',
  logoUrl: null,
  logoShape: 'rounded',
  welcomeTitle: 'Bienvenue chez YOUSSEF MOTIV',
  welcomeSubtitle: 'Accessoires bien choisis',
  bioAbout:
    'Coques premium, écouteurs QCY et accessoires essentiels au Maroc. Paiement à la livraison (COD) et support rapide via WhatsApp.',
  instagramBio:
    'YOUSSEF MOTIV\nAccessoires mobiles & audio bien choisis\nLivraison partout au Maroc (COD)\nCasablanca & Berkane',
  bioLinkDescriptions: {
    nouveautes: 'Découvrez nos derniers arrivages',
    coques: 'Large choix pour tous les modèles',
    audio: 'Écouteurs, casques & enceintes',
    whatsapp: 'Contactez-nous rapidement',
    magasins: 'Casablanca • Berkane',
    visiter: 'Toute la boutique en ligne',
  },
  websiteLabel: 'www.youssefmotiv.ma',
  announcements: [
    'PAIEMENT À LA LIVRAISON (COD)',
    "LIVRAISON OFFERTE DÈS 500 DH D'ACHAT",
    "VOTRE BOUTIQUE D'ACCESSOIRES AU MAROC",
  ],
  whatsappNumber: '+212 6 61 00 00 01',
  contactEmail: 'contact@youssefmotiv.ma',
  instagramUrl: 'https://instagram.com',
  tiktokUrl: 'https://tiktok.com',
  youtubeUrl: 'https://youtube.com',
  freeShippingThresholdDh: 500,
  standardShippingDh: 35,
  newsletterText: 'Inscrivez-vous pour nos lancements et actualités exclusives.',
  helpNote: 'Support client WhatsApp : +212 6 61 00 00 01 (Lun–Sam, 10h–20h).',
  infoText:
    'Paiement à la livraison (COD) partout au Maroc. Échange ou retour sous 7 jours pour les produits non ouverts.',
  aboutText:
    'YOUSSEF MOTIV sélectionne des accessoires mobiles et audio durables : coques protectrices, écouteurs QCY certifiés, chargeurs rapides et essentiels du quotidien.',
  copyrightText: '© 2026 YOUSSEF MOTIV®.',
  stores: STORE_LOCATIONS,
};

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'coques',
    label: 'Coques',
    subtitle: 'Large choix pour tous les modèles',
    image: HERO_IMAGES.caseFeatured,
    art: 'case-burgundy',
  },
  {
    id: 'protection',
    label: 'Protection-Intégrale',
    subtitle: 'Verre trempé 9H & films privacy',
    art: 'cat-protection',
  },
  {
    id: 'charge',
    label: 'Solutions de Charge',
    subtitle: 'Chargeurs GaN, câbles & batteries',
    art: 'cat-charge',
  },
  {
    id: 'smartwatch',
    label: 'Smartwatch',
    subtitle: 'Montres connectées & bracelets',
    art: 'cat-smartwatch',
  },
  {
    id: 'audio',
    label: 'Audio',
    subtitle: 'Écouteurs, casques & enceintes',
    image: HERO_IMAGES.earbudsNoir,
    art: 'earbuds-noir',
  },
  {
    id: 'auto',
    label: 'Auto',
    subtitle: 'Supports MagSafe & aspirateurs auto',
    art: 'cat-auto',
  },
  {
    id: 'bag-wallet',
    label: 'Bag & Wallet',
    subtitle: 'Sacs tech & porte-cartes MagSafe',
    art: 'cat-bag',
  },
];

export const PRODUCTS: Product[] = [
  // Featured iPhone 18 Series
  {
    id: 'iphone-18-series-featured',
    name: 'iPhone 18 Series',
    shortLabel: 'iPhone 18 Series',
    category: 'coques',
    series: '18',
    priceDh: 249,
    image: HERO_IMAGES.caseFeatured,
    art: 'case-burgundy',
    description:
      'Nouvelle coque texturée bordeaux avec anneau MagSafe intégré faisant office de support inclinable. Protection renforcée autour du bloc caméra en aluminium.',
    options: ['18 Pro Max', '18 Pro', 'Duo'],
    isNew: true,
    isFeatured: true,
    inStock: true,
    specs: ['MagSafe + Ring Stand', 'Finition cuir grainé', 'Cadre caméra surélevé'],
  },

  // 17 SÉRIE
  {
    id: 'case-17-pro-max',
    name: 'Coque iPhone 17 Pro Max - Orange',
    shortLabel: '17 PRO MAX',
    category: 'coques',
    series: '17',
    priceDh: 199,
    image: HERO_IMAGES.caseOrange,
    art: 'case-orange',
    description:
      'Design bicolore signature avec dos orange mat anti-traces et contour antichoc noir renforcé aux 4 coins.',
    options: ['Orange / Noir', 'Noir Mat', 'Bleu Nuit'],
    isNew: true,
    inStock: true,
    specs: ['Bumper antichoc 3m', 'Compatible MagSafe', 'Boutons métalliques'],
  },
  {
    id: 'case-17-pro',
    name: 'Coque iPhone 17 Pro - Cuir Marron',
    shortLabel: '17 PRO',
    category: 'coques',
    series: '17',
    priceDh: 219,
    image: HERO_IMAGES.caseBrown,
    art: 'case-brown',
    description:
      'Cuir pleine fleur chocolat avec patine naturelle et plateau caméra protégé en alliage brossé.',
    options: ['Marron Expresso', 'Bordeaux', 'Noir Obsidienne'],
    isNew: true,
    inStock: true,
    specs: ['Cuir pleine fleur', 'Doublure microfibre', 'Aimants N52'],
  },
  {
    id: 'case-17-standard',
    name: 'Coque iPhone 17 - Bleu Ardoise',
    shortLabel: '17',
    category: 'coques',
    series: '17',
    priceDh: 149,
    art: 'case-blue',
    description:
      'Silicone liquide ultra-doux au toucher soyeux, profil fin et ajustement précis pour iPhone 17.',
    options: ['Bleu Ardoise', 'Sable', 'Noir'],
    inStock: true,
    specs: ['Silicone liquide', 'Profil ultra-fin 1.8mm', 'Anti-poussière'],
  },
  {
    id: 'case-17-air',
    name: 'Coque iPhone 17 Air - Tissé Terracotta',
    shortLabel: '17 AIR',
    category: 'coques',
    series: '17',
    priceDh: 189,
    art: 'case-striped',
    description:
      'Texture tissée inspirée des ateliers marocains avec dégradé géométrique terre cuite et bordeaux profond.',
    options: ['Terracotta Tissé', 'Marine Tissé'],
    isNew: true,
    inStock: true,
    specs: ['Tissage haute densité', 'Poids plume 26g', 'Compatible charge sans fil'],
  },

  // 16 SÉRIE
  {
    id: 'case-16-pro-max',
    name: 'Coque iPhone 16 Pro Max - Bordeaux MagSafe',
    shortLabel: '16 PRO MAX',
    category: 'coques',
    series: '16',
    priceDh: 189,
    image: HERO_IMAGES.caseFeatured,
    art: 'case-burgundy',
    description:
      'Support circulaire rotatif intégré pour regarder vos vidéos sans effort et maintien MagSafe puissant.',
    options: ['Bordeaux', 'Noir', 'Titane Naturel'],
    inStock: true,
    specs: ['Anneau rotatif 360°', 'Protection caméra', 'Compatible MagSafe'],
  },
  {
    id: 'case-16-pro',
    name: 'Coque iPhone 16 Pro - Cuir Expresso',
    shortLabel: '16 PRO',
    category: 'coques',
    series: '16',
    priceDh: 179,
    image: HERO_IMAGES.caseBrown,
    art: 'case-brown',
    description:
      'Finition cuir souple et élégante qui épouse parfaitement les courbes de l’iPhone 16 Pro.',
    options: ['Marron', 'Camel', 'Noir'],
    inStock: true,
    specs: ['Cuir souple', 'Doublure velours', 'Bouton Capture dégagé'],
  },
  {
    id: 'case-16-plus',
    name: 'Coque iPhone 16 Plus - Orange Rugged',
    shortLabel: '16 PLUS',
    category: 'coques',
    series: '16',
    priceDh: 169,
    image: HERO_IMAGES.caseOrange,
    art: 'case-orange',
    description:
      'Protection renforcée anti-chute avec grip latéral ergonomique et panneau arrière mat.',
    options: ['Orange / Noir', 'Gris Graphite'],
    inStock: true,
    specs: ['Norme chute 3m', 'Grip latéral', 'Bords écran relevés'],
  },
  {
    id: 'case-16-standard',
    name: 'Coque iPhone 16 - Bleu Ardoise',
    shortLabel: '16',
    category: 'coques',
    series: '16',
    priceDh: 129,
    art: 'case-blue',
    description:
      'Minimaliste et douce en main, conçue pour une protection quotidienne sans alourdir le téléphone.',
    options: ['Bleu Ardoise', 'Craie', 'Noir'],
    inStock: true,
    specs: ['Silicone mat', 'Lavable facilement', 'Compatible MagSafe'],
  },

  // 15 SÉRIE
  {
    id: 'case-15-pro-max',
    name: 'Coque iPhone 15 Pro Max - Cuir Marron',
    shortLabel: '15 PRO MAX',
    category: 'coques',
    series: '15',
    priceDh: 159,
    image: HERO_IMAGES.caseBrown,
    art: 'case-brown',
    description:
      'Protection fine en cuir marron vieilli avec intérieur microfibre doux anti-rayures.',
    options: ['Marron', 'Noir'],
    inStock: true,
    specs: ['Cuir véritable', 'MagSafe intégré', 'Boutons réactifs'],
  },
  {
    id: 'case-15-pro',
    name: 'Coque iPhone 15 Pro - Orange Armor',
    shortLabel: '15 PRO',
    category: 'coques',
    series: '15',
    priceDh: 149,
    image: HERO_IMAGES.caseOrange,
    art: 'case-orange',
    description:
      'Coque antichoc légère au look affirmé pour sécuriser votre iPhone 15 Pro au quotidien.',
    options: ['Orange / Noir', 'Noir'],
    inStock: true,
    specs: ['Antichoc TPU', 'Anti-jaunissement', 'MagSafe'],
  },
  {
    id: 'case-15-plus',
    name: 'Coque iPhone 15 Plus - Tissé Terracotta',
    shortLabel: '15 PLUS',
    category: 'coques',
    series: '15',
    priceDh: 139,
    art: 'case-striped',
    description:
      'Finition textile structurée, prise en main agréable et protection complète des angles.',
    options: ['Terracotta', 'Anthracite'],
    inStock: true,
    specs: ['Dos tissé', 'Léger 28g', 'Contours souples'],
  },
  {
    id: 'case-15-standard',
    name: 'Coque iPhone 15 - Bleu Ardoise',
    shortLabel: '15',
    category: 'coques',
    series: '15',
    priceDh: 119,
    art: 'case-blue',
    description:
      'L’essentiel au quotidien : silicone doux, bordure relevée et finition mate intemporelle.',
    options: ['Bleu Ardoise', 'Noir'],
    inStock: true,
    specs: ['Silicone doux', 'Ultra-fin', 'Anti-traces'],
  },

  // EARBUDS (exact 2x2 products from screenshot 5)
  {
    id: 'qcy-melobuds-pro-noir',
    name: 'QCY MeloBuds Pro - Noir',
    category: 'audio',
    priceDh: 399,
    image: HERO_IMAGES.earbudsNoir,
    art: 'earbuds-noir',
    description:
      'Réduction de bruit active adaptative jusqu’à 46 dB, certification Hi-Res Audio LDAC et autonomie totale de 34 heures.',
    options: ['Noir Graphite'],
    isNew: true,
    inStock: true,
    specs: ['ANC 46 dB adaptatif', 'LDAC Hi-Res Audio', '34h d’autonomie'],
  },
  {
    id: 'qcy-melobuds-pro-blanc',
    name: 'QCY MeloBuds Pro - Blanc',
    category: 'audio',
    priceDh: 399,
    image: HERO_IMAGES.earbudsBlanc,
    art: 'earbuds-blanc',
    description:
      'La même signature sonore Hi-Res LDAC et réduction de bruit 46 dB dans une finition blanc nacré & argent brossé.',
    options: ['Blanc Nacré'],
    isNew: true,
    inStock: true,
    specs: ['ANC 46 dB adaptatif', '6 micros AI appels', 'Charge rapide USB-C'],
  },
  {
    id: 'qcy-crossky-r70-noir',
    name: 'QCY Crossky R70 - Noir',
    category: 'audio',
    priceDh: 499,
    art: 'earbuds-r70',
    description:
      'Écouteurs open-ear à crochets souples pour le sport et les trajets urbains : son directionnel clair tout en restant attentif à votre environnement.',
    options: ['Noir / Titane'],
    isNew: true,
    inStock: true,
    specs: ['Design Open-Ear sport', 'Résistance eau IPX5', 'Autonomie 42h'],
  },
  {
    id: 'qcy-crossky-c30-noir',
    name: 'QCY Crossky C30 - Noir',
    category: 'audio',
    priceDh: 379,
    art: 'earbuds-c30',
    description:
      'Format clip-on ultra-léger à mémoire de forme. Confort invisible toute la journée et basses équilibrées sans occlusion du conduit auditif.',
    options: ['Noir Mat'],
    inStock: true,
    specs: ['Clip-On ergonomique', 'Double connexion Bluetooth', 'Charge USB-C'],
  },

  // Additional categories for NavDrawer & Search
  {
    id: 'prot-integrale-privacy',
    name: 'Verre Trempé Intégral Privacy 9H',
    category: 'protection',
    priceDh: 99,
    art: 'cat-protection',
    description:
      'Protection écran bord à bord anti-espion avec applicateur de pose rapide sans bulles.',
    options: ['iPhone 17 Pro Max', 'iPhone 17 Pro', 'iPhone 16 Pro'],
    inStock: true,
    specs: ['Dureté 9H', 'Filtre anti-espion 28°', 'Kit de pose inclus'],
  },
  {
    id: 'charge-gan-65w',
    name: 'Chargeur Rapide GaN 65W + Câble USB-C',
    category: 'charge',
    priceDh: 279,
    art: 'cat-charge',
    description:
      'Double port USB-C Power Delivery compact pour charger smartphone, tablette et laptop en toute sécurité.',
    options: ['Noir Mat', 'Blanc'],
    isNew: true,
    inStock: true,
    specs: ['Technologie GaN 65W', '3 ports (2 USB-C + USB-A)', 'Protection surchauffe'],
  },
  {
    id: 'smartwatch-active-amoled',
    name: 'Montre Connectée Active AMOLED',
    category: 'smartwatch',
    priceDh: 549,
    art: 'cat-smartwatch',
    description:
      'Écran AMOLED 1.43", appels Bluetooth, suivi sportif complet et jusqu’à 10 jours d’autonomie.',
    options: ['Noir Titanium', 'Argent'],
    inStock: true,
    specs: ['Écran AMOLED Always-On', 'Étanche 5 ATM', '100+ modes sport'],
  },
  {
    id: 'auto-vac-pro',
    name: 'Aspirateur Auto Sans Fil Compact Pro',
    category: 'auto',
    priceDh: 349,
    art: 'cat-auto',
    description:
      'Puissance d’aspiration 12000 Pa, embouts multiples et format bouteille idéal pour la boîte à gants.',
    options: ['Noir / Rouge'],
    inStock: true,
    specs: ['Aspiration 12000 Pa', 'Recharge USB-C', 'Filtre HEPA lavable'],
  },
  {
    id: 'bag-tech-organizer',
    name: 'Sac à Dos Tech Minimal + Pochette',
    category: 'bag-wallet',
    priceDh: 489,
    art: 'cat-bag',
    description:
      'Tissu déperlant résistant, compartiment PC 16" matelassé et trousse d’accessoires assortie.',
    options: ['Bleu Marine', 'Noir'],
    isNew: true,
    inStock: true,
    specs: ['Compartiment 16"', 'Tissu imperméable', 'Pochette offerte'],
  },
];

export const SERIES_TABS: Array<{ id: '17' | '16' | '15'; num: string; label: string }> = [
  { id: '17', num: '17', label: 'SÉRIE' },
  { id: '16', num: '16', label: 'SÉRIE' },
  { id: '15', num: '15', label: 'SÉRIE' },
];
