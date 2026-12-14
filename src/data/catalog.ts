import type { Language } from '../i18n/translations';

export type WeightOption = '250g' | '500g' | '1kg';

export type CategoryKey =
  | 'all'
  | 'pickles'
  | 'podis'
  | 'chutneys'
  | 'non-veg'
  | 'snacks';

export type PairingKey = 'dal-rice' | 'parathas' | 'curd-rice' | 'travel-snacks';

export type VisualKind = 'photo' | 'podi-bowl' | 'snack-bowl';

export interface Product {
  id: string;
  name: string;
  nameTe: string;
  shortName: string;
  category: Exclude<CategoryKey, 'all'>;
  categoryLabel: string;
  categoryLabelTe: string;
  keyIngredient: string;
  keyIngredientTe: string;
  description: string;
  descriptionTe: string;
  spiceLevel: 1 | 2 | 3 | 4 | 5;
  spiceLabel: string;
  spiceLabelTe: string;
  rating: number;
  reviewCount: number;
  prices: Record<WeightOption, number>;
  image: string;
  imageAlt: string;
  visualKind: VisualKind;
  bowlColor?: string;
  bowlAccent?: string;
  pairings: PairingKey[];
  isBestseller?: boolean;
  isNonVeg?: boolean;
  inStock?: boolean;
  oilType: string;
  oilTypeTe: string;
}

export interface MiniUpsellProduct {
  id: string;
  name: string;
  nameTe: string;
  weight: string;
  price: number;
  description: string;
  descriptionTe: string;
  image: string;
  imageAlt: string;
}

export interface MealPairing {
  key: PairingKey;
  title: string;
  titleTe: string;
  subtitle: string;
  subtitleTe: string;
  note: string;
  noteTe: string;
  accentBg: string;
  recommendedIds: string[];
}

export interface CustomerReview {
  id: string;
  name: string;
  city: string;
  cityTe: string;
  rating: number;
  picklePurchased: string;
  picklePurchasedTe: string;
  quote: string;
  quoteTe: string;
  date: string;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  nameTe?: string;
  weight: string;
  unitPrice: number;
  quantity: number;
  image: string;
  visualKind?: VisualKind;
  bowlColor?: string;
  subtitle?: string;
}

export const BRAND_LOGO_PATH = '/assets/druvikas-logo-wordmark.png';

export const HERO_IMAGE_PATH =
  '/src/assets/images/hero_pickle_trio_1797218162849.jpg';

export const KITCHEN_PHONE_DISPLAY = '+91 83176 27821';
export const KITCHEN_PHONE_RAW = '8317627821';

const IMG_MANGO = '/src/assets/images/jar_avakaya_mango_1797218164959.jpg';
const IMG_GONGURA = '/src/assets/images/jar_gongura_leaf_1797218163696.jpg';
const IMG_GARLIC = '/src/assets/images/jar_fiery_garlic_1797218165358.jpg';
const IMG_LIME = '/src/assets/images/jar_sweet_lime_1797218166031.jpg';
const IMG_CHILLI = '/src/assets/images/jar_red_chilli_1797218166500.jpg';
const IMG_PODI_GREEN = '/src/assets/images/podi_curry_leaf_1797222153512.jpg';
const IMG_PODI_KARAM = '/src/assets/images/podi_karam_peanut_1797222154403.jpg';
const IMG_PODI_GOLDEN = '/src/assets/images/podi_dry_fruits_1797222155326.jpg';
const IMG_NONVEG_MEAT = '/src/assets/images/pickle_nonveg_meat_1797222155570.jpg';
const IMG_NONVEG_PRAWNS = '/src/assets/images/pickle_seafood_prawns_1797222156212.jpg';
const IMG_SNACKS = '/src/assets/images/snacks_boondi_mixture_1797222158023.jpg';

export interface ProductImagePreset {
  label: string;
  src: string;
}

export const PRODUCT_IMAGE_PRESETS: ProductImagePreset[] = [
  { label: 'Mango Avakaya Jar', src: IMG_MANGO },
  { label: 'Gongura & Leafy Jar', src: IMG_GONGURA },
  { label: 'Fiery Garlic Jar', src: IMG_GARLIC },
  { label: 'Sweet Lime / Lemon Jar', src: IMG_LIME },
  { label: 'Red Chilli Karam Jar', src: IMG_CHILLI },
  { label: 'Green Herbal Podi', src: IMG_PODI_GREEN },
  { label: 'Karam & Peanut Podi', src: IMG_PODI_KARAM },
  { label: 'Dry Fruits & Sesame Podi', src: IMG_PODI_GOLDEN },
  { label: 'Mutton / Chicken Pickle', src: IMG_NONVEG_MEAT },
  { label: 'Prawns / Fish Pickle', src: IMG_NONVEG_PRAWNS },
  { label: 'Boondi & Mixture Snacks', src: IMG_SNACKS },
  { label: 'Signature Pickle Trio', src: HERO_IMAGE_PATH },
];

export const CATEGORIES: { key: CategoryKey; label: string; labelTe: string }[] = [
  { key: 'all', label: 'All Menu', labelTe: 'అన్నీ' },
  { key: 'pickles', label: 'Pickles', labelTe: 'పచ్చళ్ళు' },
  { key: 'podis', label: 'Podis', labelTe: 'పొడులు' },
  { key: 'chutneys', label: 'Leafy Chutneys', labelTe: 'ఆకు కూరల పచ్చళ్ళు' },
  { key: 'non-veg', label: 'Non-Veg Pickles', labelTe: 'నాన్ వెజ్ పచ్చళ్ళు' },
  { key: 'snacks', label: 'Snacks', labelTe: 'స్నాక్స్' },
];

export const WEIGHT_OPTIONS: WeightOption[] = ['250g', '500g', '1kg'];

export function getLocalizedProductText(product: Product, lang: Language) {
  return {
    title: lang === 'te' ? product.nameTe : product.name,
    secondaryTitle: lang === 'te' ? product.name : product.nameTe,
    keyIngredient: lang === 'te' ? product.keyIngredientTe : product.keyIngredient,
    description: lang === 'te' ? product.descriptionTe : product.description,
    spiceLabel: lang === 'te' ? product.spiceLabelTe : product.spiceLabel,
    oilType: lang === 'te' ? product.oilTypeTe : product.oilType,
    categoryLabel: lang === 'te' ? product.categoryLabelTe : product.categoryLabel,
  };
}

export const PRODUCTS: Product[] = [
  // =========================================================================
  // 1. PICKLES (పచ్చళ్ళు) — 20 Traditional Homemade Vegetarian Pickles
  // =========================================================================
  {
    id: 'mango-pickle',
    name: 'Mango Pickle (Avakaya)',
    nameTe: 'మామిడికాయ పచ్చడి',
    shortName: 'Mango',
    category: 'pickles',
    categoryLabel: 'Pickles',
    categoryLabelTe: 'పచ్చళ్ళు',
    keyIngredient: 'Raw Mango & Mustard Masala',
    keyIngredientTe: 'పచ్చి మామిడికాయ & ఆవపిండి',
    description:
      'Classic Telugu Avakaya cut from crisp raw mangoes, stone-ground mustard, Guntur chilli, and wood-pressed sesame oil.',
    descriptionTe:
      'తాజా పచ్చి మామిడి ముక్కలు, ఆవపిండి, గుంటూరు కారం మరియు స్వచ్ఛమైన నువ్వుల నూనెతో చేసిన అసలైన ఆవకాయ.',
    spiceLevel: 4,
    spiceLabel: 'Spicy',
    spiceLabelTe: 'కారం',
    rating: 4.9,
    reviewCount: 642,
    prices: { '250g': 249, '500g': 469, '1kg': 889 },
    image: IMG_MANGO,
    imageAlt: 'Homemade Mango Avakaya Pickle in glass jar',
    visualKind: 'photo',
    pairings: ['dal-rice', 'curd-rice'],
    isBestseller: true,
    oilType: 'Cold-Pressed Sesame Oil',
    oilTypeTe: 'గానుగ నువ్వుల నూనె',
  },
  {
    id: 'gongura-pickle',
    name: 'Gongura Pickle',
    nameTe: 'గోంగూర పచ్చడి',
    shortName: 'Gongura',
    category: 'pickles',
    categoryLabel: 'Pickles',
    categoryLabelTe: 'పచ్చళ్ళు',
    keyIngredient: 'Red Sorrel Leaf & Guntur Chilli',
    keyIngredientTe: 'ఎర్ర గోంగూర & గుంటూరు మిర్చి',
    description:
      'Signature Andhra red sorrel leaves slow-cooked with roasted fenugreek, crisp garlic, and fiery red chillies.',
    descriptionTe:
      'ఎర్ర గోంగూర ఆకులను వెల్లుల్లి, మెంతులు మరియు గుంటూరు మిర్చితో కలిపి చేసిన పుల్లని కమ్మని ఆంధ్ర గోంగూర.',
    spiceLevel: 4,
    spiceLabel: 'Spicy & Tangy',
    spiceLabelTe: 'పులుపు & కారం',
    rating: 4.9,
    reviewCount: 498,
    prices: { '250g': 259, '500g': 489, '1kg': 929 },
    image: IMG_GONGURA,
    imageAlt: 'Homemade Gongura sorrel leaf pickle jar',
    visualKind: 'photo',
    pairings: ['dal-rice', 'curd-rice'],
    isBestseller: true,
    oilType: 'Cold-Pressed Sesame Oil',
    oilTypeTe: 'గానుగ నువ్వుల నూనె',
  },
  {
    id: 'garlic-pickle',
    name: 'Garlic Pickle',
    nameTe: 'వెల్లుల్లి పచ్చడి',
    shortName: 'Garlic',
    category: 'pickles',
    categoryLabel: 'Pickles',
    categoryLabelTe: 'పచ్చళ్ళు',
    keyIngredient: 'Whole Desi Garlic Cloves',
    keyIngredientTe: 'నాటు వెల్లుల్లి రెబ్బలు',
    description:
      'Plump hand-peeled garlic cloves steeped in smoky red chilli, cracked fenugreek, and fragrant gingelly oil.',
    descriptionTe:
      'నాటు వెల్లుల్లి రెబ్బలను కారం, మెంతిపొడి మరియు గానుగ నూనెలో ఊరబెట్టి చేసిన ఘాటైన వెల్లుల్లి పచ్చడి.',
    spiceLevel: 5,
    spiceLabel: 'Extra Fiery',
    spiceLabelTe: 'మంచి ఘాటు',
    rating: 4.8,
    reviewCount: 386,
    prices: { '250g': 259, '500g': 489, '1kg': 919 },
    image: IMG_GARLIC,
    imageAlt: 'Homemade whole-clove Garlic Pickle in glass jar',
    visualKind: 'photo',
    pairings: ['parathas', 'travel-snacks'],
    isBestseller: true,
    oilType: 'Cold-Pressed Sesame Oil',
    oilTypeTe: 'గానుగ నువ్వుల నూనె',
  },
  {
    id: 'amla-pickle',
    name: 'Amla / Gooseberry Pickle',
    nameTe: 'ఉసిరికాయ పచ్చడి',
    shortName: 'Amla',
    category: 'pickles',
    categoryLabel: 'Pickles',
    categoryLabelTe: 'పచ్చళ్ళు',
    keyIngredient: 'Whole Indian Gooseberry',
    keyIngredientTe: 'తాజా ఉసిరికాయలు',
    description:
      'Vitamin-rich whole gooseberries lightly simmered and cured in turmeric, mustard powder, and tangy lemon.',
    descriptionTe:
      'పోషకాలతో నిండిన ఉసిరికాయలను పసుపు, ఆవపిండి మరియు నిమ్మరసంతో సంప్రదాయ పద్ధతిలో పట్టిన పచ్చడి.',
    spiceLevel: 3,
    spiceLabel: 'Medium Spice',
    spiceLabelTe: 'మధ్యస్థ కారం',
    rating: 4.9,
    reviewCount: 312,
    prices: { '250g': 239, '500g': 449, '1kg': 849 },
    image: IMG_LIME,
    imageAlt: 'Homemade Amla Gooseberry Pickle jar',
    visualKind: 'photo',
    pairings: ['dal-rice', 'curd-rice'],
    isBestseller: true,
    oilType: 'Cold-Pressed Groundnut Oil',
    oilTypeTe: 'గానుగ వేరుశెనగ నూనె',
  },
  {
    id: 'lemon-pickle',
    name: 'Lemon Pickle',
    nameTe: 'నిమ్మకాయ పచ్చడి',
    shortName: 'Lemon',
    category: 'pickles',
    categoryLabel: 'Pickles',
    categoryLabelTe: 'పచ్చళ్ళు',
    keyIngredient: 'Sun-Cured Kagzi Lemon',
    keyIngredientTe: 'ఎండలో ఊరిన నిమ్మకాయలు',
    description:
      'Juicy thin-skinned lemons naturally sun-cured with rock salt, turmeric, and aromatic red chilli tempering.',
    descriptionTe:
      'తాజా నిమ్మకాయలను రాళ్ళ ఉప్పు, పసుపు మరియు కారం కలిపి ఎండలో ఊరబెట్టిన సంప్రదాయ నిమ్మకాయ పచ్చడి.',
    spiceLevel: 3,
    spiceLabel: 'Tangy Zest',
    spiceLabelTe: 'పుల్లని రుచి',
    rating: 4.9,
    reviewCount: 421,
    prices: { '250g': 219, '500g': 409, '1kg': 779 },
    image: IMG_LIME,
    imageAlt: 'Homemade Lemon Pickle jar',
    visualKind: 'photo',
    pairings: ['curd-rice', 'travel-snacks'],
    isBestseller: true,
    oilType: 'Minimal Oil Sun-Cured',
    oilTypeTe: 'ఎండలో ఊరబెట్టినది',
  },
  {
    id: 'tomato-pickle',
    name: 'Tomato Pickle',
    nameTe: 'టమాటా పచ్చడి',
    shortName: 'Tomato',
    category: 'pickles',
    categoryLabel: 'Pickles',
    categoryLabelTe: 'పచ్చళ్ళు',
    keyIngredient: 'Sun-Dried Country Tomatoes',
    keyIngredientTe: 'నాటు టమాటాలు & చింతపండు',
    description:
      'Ripe country tomatoes slow-reduced with aged tamarind, curry leaves, roasted fenugreek, and garlic tempering.',
    descriptionTe:
      'నాటు టమాటాలను చింతపండు, వెల్లుల్లి, కరివేపాకు తాలింపుతో నెమ్మదిగా ఉడికించిన కమ్మని టమాటా పచ్చడి.',
    spiceLevel: 3,
    spiceLabel: 'Tangy & Mild-Hot',
    spiceLabelTe: 'పులుపు & కారం',
    rating: 4.9,
    reviewCount: 465,
    prices: { '250g': 229, '500g': 429, '1kg': 819 },
    image: IMG_MANGO,
    imageAlt: 'Homemade Telugu Tomato Pickle jar',
    visualKind: 'photo',
    pairings: ['dal-rice', 'parathas'],
    isBestseller: true,
    oilType: 'Cold-Pressed Sesame Oil',
    oilTypeTe: 'గానుగ నువ్వుల నూనె',
  },
  {
    id: 'mixed-vegetable-pickle',
    name: 'Mixed Vegetable Pickle',
    nameTe: 'మిక్స్ కూరగాయల పచ్చడి',
    shortName: 'Mixed Veg',
    category: 'pickles',
    categoryLabel: 'Pickles',
    categoryLabelTe: 'పచ్చళ్ళు',
    keyIngredient: 'Carrot, Cauliflower & Turnip',
    keyIngredientTe: 'క్యారెట్, కాలీఫ్లవర్ & కూరగాయలు',
    description:
      'Crunchy seasonal medley of farm vegetables tossed in mustard-chilli spice blend and tempered oil.',
    descriptionTe:
      'తాజా కూరగాయల ముక్కలను ఆవపిండి, కారం మరియు కమ్మని తాలింపుతో కలిపి చేసిన మిక్స్ కూరగాయల పచ్చడి.',
    spiceLevel: 3,
    spiceLabel: 'Balanced Spice',
    spiceLabelTe: 'సమతుల్య కారం',
    rating: 4.8,
    reviewCount: 214,
    prices: { '250g': 229, '500g': 429, '1kg': 809 },
    image: IMG_MANGO,
    imageAlt: 'Homemade Mixed Vegetable Pickle jar',
    visualKind: 'photo',
    pairings: ['parathas', 'travel-snacks'],
    oilType: 'Cold-Pressed Groundnut Oil',
    oilTypeTe: 'గానుగ వేరుశెనగ నూనె',
  },
  {
    id: 'green-chilli-pickle',
    name: 'Green Chilli Pickle',
    nameTe: 'పచ్చిమిరపకాయ పచ్చడి',
    shortName: 'Green Chilli',
    category: 'pickles',
    categoryLabel: 'Pickles',
    categoryLabelTe: 'పచ్చళ్ళు',
    keyIngredient: 'Fresh Green Chillies & Tamarind',
    keyIngredientTe: 'తాజా పచ్చిమిరపకాయలు & చింతపండు',
    description:
      'Bright fiery green chillies mellowed with tangy tamarind juice, roasted mustard, and hing.',
    descriptionTe:
      'తాజా పచ్చిమిరపకాయలను చింతపండు పులుపు, ఆవపిండి మరియు ఇంగువ తాలింపుతో చేసిన కారమైన పచ్చడి.',
    spiceLevel: 5,
    spiceLabel: 'Fiery Hot',
    spiceLabelTe: 'మంచి కారం',
    rating: 4.8,
    reviewCount: 238,
    prices: { '250g': 239, '500g': 449, '1kg': 849 },
    image: IMG_CHILLI,
    imageAlt: 'Homemade Green Chilli Pickle jar',
    visualKind: 'photo',
    pairings: ['dal-rice', 'parathas'],
    oilType: 'Cold-Pressed Sesame Oil',
    oilTypeTe: 'గానుగ నువ్వుల నూనె',
  },
  {
    id: 'raw-tamarind-pickle',
    name: 'Raw Tamarind Pickle (Chintakaya)',
    nameTe: 'చింతకాయ పచ్చడి',
    shortName: 'Raw Tamarind',
    category: 'pickles',
    categoryLabel: 'Pickles',
    categoryLabelTe: 'పచ్చళ్ళు',
    keyIngredient: 'Tender Green Chintakaya',
    keyIngredientTe: 'లేత పచ్చి చింతకాయలు',
    description:
      'Heirloom pounded green tamarind pickle tempered with dried red chillies, chana dal, and crispy curry leaves.',
    descriptionTe:
      'లేత పచ్చి చింతకాయలను దంచి, ఎండుమిర్చి, శనగపప్పు మరియు కరివేపాకు తాలింపుతో చేసిన అచ్చమైన చింతకాయ పచ్చడి.',
    spiceLevel: 4,
    spiceLabel: 'Tangy & Sharp',
    spiceLabelTe: 'ఘాటైన పులుపు',
    rating: 4.9,
    reviewCount: 289,
    prices: { '250g': 249, '500g': 469, '1kg': 889 },
    image: IMG_GONGURA,
    imageAlt: 'Homemade Raw Tamarind Chintakaya Pickle',
    visualKind: 'photo',
    pairings: ['dal-rice', 'curd-rice'],
    oilType: 'Cold-Pressed Sesame Oil',
    oilTypeTe: 'గానుగ నువ్వుల నూనె',
  },
  {
    id: 'yellow-cucumber-pickle',
    name: 'Yellow Cucumber Pickle (Dosakaya)',
    nameTe: 'దోసకాయ పచ్చడి',
    shortName: 'Dosakaya',
    category: 'pickles',
    categoryLabel: 'Pickles',
    categoryLabelTe: 'పచ్చళ్ళు',
    keyIngredient: 'Crunchy Madras Dosakaya',
    keyIngredientTe: 'తాజా దోసకాయ ముక్కలు',
    description:
      'Crisp diced yellow cucumber marinated in freshly ground mustard seed, red chilli, and cooling sesame oil.',
    descriptionTe:
      'కరకరలాడే దోసకాయ ముక్కలను ఆవపిండి, కారం మరియు నువ్వుల నూనెతో కలిపి చేసిన తాజా దోసకాయ ఆవకాయ.',
    spiceLevel: 3,
    spiceLabel: 'Crisp & Mild-Hot',
    spiceLabelTe: 'కరకరలాడే కారం',
    rating: 4.8,
    reviewCount: 204,
    prices: { '250g': 229, '500g': 429, '1kg': 799 },
    image: IMG_MANGO,
    imageAlt: 'Homemade Yellow Cucumber Dosakaya Pickle',
    visualKind: 'photo',
    pairings: ['dal-rice', 'curd-rice'],
    oilType: 'Cold-Pressed Sesame Oil',
    oilTypeTe: 'గానుగ నువ్వుల నూనె',
  },
  {
    id: 'tamarind-pickle',
    name: 'Tamarind Pickle (Chintapandu)',
    nameTe: 'చింతపండు పచ్చడి',
    shortName: 'Tamarind',
    category: 'pickles',
    categoryLabel: 'Pickles',
    categoryLabelTe: 'పచ్చళ్ళు',
    keyIngredient: 'Aged Seedless Tamarind',
    keyIngredientTe: 'పాత చింతపండు & బెల్లం',
    description:
      'Deep, lip-smacking tamarind pickle balanced with roasted fenugreek, red chillies, and a hint of jaggery.',
    descriptionTe:
      'చింతపండును మెంతిపిండి, కారం మరియు కొద్దిగా బెల్లంతో కలిపి చేసిన నోరూరించే చింతపండు పచ్చడి.',
    spiceLevel: 3,
    spiceLabel: 'Sweet-Tangy',
    spiceLabelTe: 'పులుపు & తీపి',
    rating: 4.8,
    reviewCount: 196,
    prices: { '250g': 229, '500g': 429, '1kg': 799 },
    image: IMG_LIME,
    imageAlt: 'Homemade Tamarind Pickle jar',
    visualKind: 'photo',
    pairings: ['curd-rice', 'travel-snacks'],
    oilType: 'Cold-Pressed Sesame Oil',
    oilTypeTe: 'గానుగ నువ్వుల నూనె',
  },
  {
    id: 'ginger-pickle',
    name: 'Ginger Pickle (Allam Pachadi)',
    nameTe: 'అల్లం పచ్చడి',
    shortName: 'Ginger',
    category: 'pickles',
    categoryLabel: 'Pickles',
    categoryLabelTe: 'పచ్చళ్ళు',
    keyIngredient: 'Fresh Young Ginger & Jaggery',
    keyIngredientTe: 'తాజా అల్లం & బెల్లం',
    description:
      'Beloved Telugu tiffin accompaniment balancing warm sautéed ginger, organic jaggery, and tangy tamarind.',
    descriptionTe:
      'ఇడ్లీ, దోశ, పెసరట్టుకు అద్భుతంగా సరిపోయే అల్లం, చింతపండు మరియు బెల్లం కలిపిన అల్లం పచ్చడి.',
    spiceLevel: 3,
    spiceLabel: 'Warm Sweet-Spicy',
    spiceLabelTe: 'తీపి & ఘాటు',
    rating: 4.9,
    reviewCount: 344,
    prices: { '250g': 239, '500g': 449, '1kg': 849 },
    image: IMG_LIME,
    imageAlt: 'Homemade Telugu Allam Ginger Pickle jar',
    visualKind: 'photo',
    pairings: ['parathas', 'travel-snacks'],
    isBestseller: true,
    oilType: 'Cold-Pressed Groundnut Oil',
    oilTypeTe: 'గానుగ వేరుశెనగ నూనె',
  },
  {
    id: 'ivy-gourd-pickle',
    name: 'Ivy Gourd Pickle (Dondakaya)',
    nameTe: 'దొండకాయ పచ్చడి',
    shortName: 'Ivy Gourd',
    category: 'pickles',
    categoryLabel: 'Pickles',
    categoryLabelTe: 'పచ్చళ్ళు',
    keyIngredient: 'Tender Sliced Dondakaya',
    keyIngredientTe: 'లేత దొండకాయలు',
    description:
      'Sun-wilted tender ivy gourd slices seasoned with roasted mustard, fenugreek, garlic, and Guntur chilli.',
    descriptionTe:
      'లేత దొండకాయ ముక్కలను ఆవపిండి, వెల్లుల్లి మరియు గుంటూరు కారంతో కలిపి చేసిన కమ్మని దొండకాయ పచ్చడి.',
    spiceLevel: 3,
    spiceLabel: 'Medium Spice',
    spiceLabelTe: 'మధ్యస్థ కారం',
    rating: 4.7,
    reviewCount: 148,
    prices: { '250g': 229, '500g': 429, '1kg': 809 },
    image: IMG_MANGO,
    imageAlt: 'Homemade Ivy Gourd Dondakaya Pickle',
    visualKind: 'photo',
    pairings: ['dal-rice', 'curd-rice'],
    oilType: 'Cold-Pressed Groundnut Oil',
    oilTypeTe: 'గానుగ వేరుశెనగ నూనె',
  },
  {
    id: 'bitter-gourd-pickle',
    name: 'Bitter Gourd Pickle (Kakarakaya)',
    nameTe: 'కాకరకాయ పచ్చడి',
    shortName: 'Bitter Gourd',
    category: 'pickles',
    categoryLabel: 'Pickles',
    categoryLabelTe: 'పచ్చళ్ళు',
    keyIngredient: 'Crisp Fried Kakarakaya Rings',
    keyIngredientTe: 'వేయించిన కాకరకాయ ముక్కలు',
    description:
      'Crisp golden bitter gourd rounds slow-marinated in tangy tamarind, garlic, and warm spices with zero harshness.',
    descriptionTe:
      'చేదు లేకుండా బంగారు రంగులో వేయించిన కాకరకాయ ముక్కలతో చింతపండు, వెల్లుల్లి కలిపిన కాకరకాయ పచ్చడి.',
    spiceLevel: 3,
    spiceLabel: 'Savory & Tangy',
    spiceLabelTe: 'రుచికరమైన కారం',
    rating: 4.8,
    reviewCount: 173,
    prices: { '250g': 249, '500g': 469, '1kg': 889 },
    image: IMG_GONGURA,
    imageAlt: 'Homemade Bitter Gourd Kakarakaya Pickle',
    visualKind: 'photo',
    pairings: ['dal-rice', 'curd-rice'],
    oilType: 'Cold-Pressed Groundnut Oil',
    oilTypeTe: 'గానుగ వేరుశెనగ నూనె',
  },
  {
    id: 'ridge-gourd-pickle',
    name: 'Ridge Gourd Pickle (Beerakaya)',
    nameTe: 'బీరకాయ పచ్చడి',
    shortName: 'Ridge Gourd',
    category: 'pickles',
    categoryLabel: 'Pickles',
    categoryLabelTe: 'పచ్చళ్ళు',
    keyIngredient: 'Fresh Ridge Gourd & Sesame',
    keyIngredientTe: 'తాజా బీరకాయ & నువ్వులు',
    description:
      'Homestyle roasted ridge gourd blended with nutty toasted sesame, cumin, tamarind, and tempered mustard.',
    descriptionTe:
      'తాజా బీరకాయను వేయించిన నువ్వులు, జీలకర్ర మరియు తాలింపుతో చేసిన ఆరోగ్యకరమైన బీరకాయ పచ్చడి.',
    spiceLevel: 2,
    spiceLabel: 'Mild & Nutty',
    spiceLabelTe: 'తక్కువ కారం',
    rating: 4.7,
    reviewCount: 132,
    prices: { '250g': 229, '500g': 429, '1kg': 799 },
    image: IMG_GONGURA,
    imageAlt: 'Homemade Ridge Gourd Beerakaya Pickle',
    visualKind: 'photo',
    pairings: ['dal-rice', 'curd-rice'],
    oilType: 'Cold-Pressed Sesame Oil',
    oilTypeTe: 'గానుగ నువ్వుల నూనె',
  },
  {
    id: 'bottle-gourd-pickle',
    name: 'Bottle Gourd Pickle (Sorakaya)',
    nameTe: 'సొరకాయ పచ్చడి',
    shortName: 'Bottle Gourd',
    category: 'pickles',
    categoryLabel: 'Pickles',
    categoryLabelTe: 'పచ్చళ్ళు',
    keyIngredient: 'Tender Sorakaya & Garlic',
    keyIngredientTe: 'లేత సొరకాయ & వెల్లుల్లి',
    description:
      'Delicate sautéed bottle gourd infused with coriander seeds, tangy tamarind, and crisp curry leaf tadka.',
    descriptionTe:
      'లేత సొరకాయ ముక్కలను ధనియాలు, చింతపండు మరియు కరివేపాకు తాలింపుతో చేసిన కమ్మని సొరకాయ పచ్చడి.',
    spiceLevel: 2,
    spiceLabel: 'Mild & Fresh',
    spiceLabelTe: 'తేలికపాటి కారం',
    rating: 4.7,
    reviewCount: 118,
    prices: { '250g': 219, '500g': 409, '1kg': 769 },
    image: IMG_LIME,
    imageAlt: 'Homemade Bottle Gourd Sorakaya Pickle',
    visualKind: 'photo',
    pairings: ['dal-rice', 'curd-rice'],
    oilType: 'Cold-Pressed Groundnut Oil',
    oilTypeTe: 'గానుగ వేరుశెనగ నూనె',
  },
  {
    id: 'okra-bendakaya-pickle',
    name: 'Okra / Bendakaya Pickle',
    nameTe: 'బెండకాయ పచ్చడి',
    shortName: 'Okra',
    category: 'pickles',
    categoryLabel: 'Pickles',
    categoryLabelTe: 'పచ్చళ్ళు',
    keyIngredient: 'Crisp Sautéed Bendakaya',
    keyIngredientTe: 'వేయించిన లేత బెండకాయలు',
    description:
      'Zero-slime, pan-crisped okra tossed with spiced roasted peanuts, tangy tamarind, and aromatic garlic.',
    descriptionTe:
      'జిగురు లేకుండా దోరగా వేయించిన బెండకాయలకు వెల్లుల్లి, కారం మరియు తాలింపు కలిపిన బెండకాయ పచ్చడి.',
    spiceLevel: 3,
    spiceLabel: 'Medium Spice',
    spiceLabelTe: 'మధ్యస్థ కారం',
    rating: 4.8,
    reviewCount: 164,
    prices: { '250g': 239, '500g': 449, '1kg': 849 },
    image: IMG_GONGURA,
    imageAlt: 'Homemade Okra Bendakaya Pickle',
    visualKind: 'photo',
    pairings: ['dal-rice', 'parathas'],
    oilType: 'Cold-Pressed Groundnut Oil',
    oilTypeTe: 'గానుగ వేరుశెనగ నూనె',
  },
  {
    id: 'cluster-beans-pickle',
    name: 'Cluster Beans Pickle (Goruchikkudu)',
    nameTe: 'గోరుచిక్కుడు పచ్చడి',
    shortName: 'Cluster Beans',
    category: 'pickles',
    categoryLabel: 'Pickles',
    categoryLabelTe: 'పచ్చళ్ళు',
    keyIngredient: 'Farm-Fresh Goruchikkudu',
    keyIngredientTe: 'తాజా గోరుచిక్కుడు కాయలు',
    description:
      'Rustic village-style cluster beans tempered with crushed garlic, roasted urad dal, and red chillies.',
    descriptionTe:
      'పల్లెటూరి రుచితో గోరుచిక్కుడు కాయలను వెల్లుల్లి, మినపప్పు మరియు ఎండుమిర్చి తాలింపుతో చేసిన పచ్చడి.',
    spiceLevel: 3,
    spiceLabel: 'Rustic Spice',
    spiceLabelTe: 'పల్లెటూరి కారం',
    rating: 4.8,
    reviewCount: 129,
    prices: { '250g': 229, '500g': 429, '1kg': 809 },
    image: IMG_GONGURA,
    imageAlt: 'Homemade Cluster Beans Goruchikkudu Pickle',
    visualKind: 'photo',
    pairings: ['dal-rice', 'curd-rice'],
    oilType: 'Cold-Pressed Groundnut Oil',
    oilTypeTe: 'గానుగ వేరుశెనగ నూనె',
  },
  {
    id: 'green-chilli-garlic-pickle',
    name: 'Green Chilli & Garlic Pickle',
    nameTe: 'పచ్చిమిరపకాయ వెల్లుల్లి పచ్చడి',
    shortName: 'Chilli & Garlic',
    category: 'pickles',
    categoryLabel: 'Pickles',
    categoryLabelTe: 'పచ్చళ్ళు',
    keyIngredient: 'Green Chilli & Whole Garlic',
    keyIngredientTe: 'పచ్చిమిర్చి & నాటు వెల్లుల్లి',
    description:
      'Punchy twin blend of zesty green chillies and roasted desi garlic cloves for serious heat lovers.',
    descriptionTe:
      'పచ్చిమిరపకాయల ఘాటు మరియు వెల్లుల్లి సువాసన కలిసిన అద్భుతమైన పచ్చిమిరపకాయ వెల్లుల్లి పచ్చడి.',
    spiceLevel: 5,
    spiceLabel: 'Extra Fiery',
    spiceLabelTe: 'మంచి ఘాటు',
    rating: 4.9,
    reviewCount: 256,
    prices: { '250g': 249, '500g': 469, '1kg': 889 },
    image: IMG_GARLIC,
    imageAlt: 'Homemade Green Chilli and Garlic Pickle',
    visualKind: 'photo',
    pairings: ['parathas', 'dal-rice'],
    oilType: 'Cold-Pressed Sesame Oil',
    oilTypeTe: 'గానుగ నువ్వుల నూనె',
  },
  {
    id: 'special-karam-pickle',
    name: 'Special Karam Pickle',
    nameTe: 'ప్రత్యేక కారం పచ్చడి',
    shortName: 'Special Karam',
    category: 'pickles',
    categoryLabel: 'Pickles',
    categoryLabelTe: 'పచ్చళ్ళు',
    keyIngredient: 'Ripe Red Chillies & Heirloom Masala',
    keyIngredientTe: 'పండుమిర్చి & ప్రత్యేక మసాలా',
    description:
      'Druvika’s signature ripe red chilli karam pickle—velvety, vibrant crimson, and rich with toasted fenugreek.',
    descriptionTe:
      'పండుమిర్చి మరియు ద్రువిక ప్రత్యేక మసాలాలతో తయారుచేసిన ఘాటైన, ఎర్రని ప్రత్యేక కారం పచ్చడి.',
    spiceLevel: 5,
    spiceLabel: 'Signature Hot',
    spiceLabelTe: 'ప్రత్యేక కారం',
    rating: 4.9,
    reviewCount: 318,
    prices: { '250g': 259, '500g': 489, '1kg': 929 },
    image: IMG_CHILLI,
    imageAlt: 'Homemade Special Karam Red Chilli Pickle',
    visualKind: 'photo',
    pairings: ['dal-rice', 'parathas'],
    isBestseller: true,
    oilType: 'Cold-Pressed Sesame Oil',
    oilTypeTe: 'గానుగ నువ్వుల నూనె',
  },

  // =========================================================================
  // 2. PODIS (పొడులు) — 11 Aromatic Homemade Spice Powders
  // =========================================================================
  {
    id: 'curry-leaves-podi',
    name: 'Curry Leaves Podi',
    nameTe: 'కరివేపాకు పొడి',
    shortName: 'Curry Leaves Podi',
    category: 'podis',
    categoryLabel: 'Podis',
    categoryLabelTe: 'పొడులు',
    keyIngredient: 'Shade-Dried Karivepaku & Dal',
    keyIngredientTe: 'తాజా కరివేపాకు & పప్పులు',
    description:
      'Fragrant shade-dried curry leaves dry-roasted with urad dal, chana dal, cumin, and garlic—heavenly with hot rice and ghee.',
    descriptionTe:
      'నీడలో ఆరబెట్టిన కరివేపాకు, మినపప్పు, జీలకర్ర మరియు వెల్లుల్లితో చేసిన కమ్మని కరివేపాకు పొడి.',
    spiceLevel: 2,
    spiceLabel: 'Aromatic Mild',
    spiceLabelTe: 'సువాసన & తేలిక కారం',
    rating: 4.9,
    reviewCount: 412,
    prices: { '250g': 199, '500g': 379, '1kg': 719 },
    image: IMG_PODI_GREEN,
    imageAlt: 'Homemade Curry Leaves Podi spice powder',
    visualKind: 'photo',
    bowlColor: '#3E6B38',
    bowlAccent: '#699B58',
    pairings: ['dal-rice', 'travel-snacks'],
    isBestseller: true,
    oilType: 'Dry-Roasted · Zero Oil',
    oilTypeTe: 'నూనె లేకుండా వేయించినది',
  },
  {
    id: 'drumstick-leaves-podi',
    name: 'Drumstick Leaves Podi (Munagaku)',
    nameTe: 'మునగాకు పొడి',
    shortName: 'Munagaku Podi',
    category: 'podis',
    categoryLabel: 'Podis',
    categoryLabelTe: 'పొడులు',
    keyIngredient: 'Moringa Leaves & Roasted Lentils',
    keyIngredientTe: 'తాజా మునగాకు & వేయించిన పప్పులు',
    description:
      'Iron-rich moringa leaves carefully cleaned, dried, and ground with roasted lentils, coriander, and garlic.',
    descriptionTe:
      'పోషకాలతో నిండిన మునగాకును శనగపప్పు, ధనియాలు మరియు వెల్లుల్లితో కలిపి దంచిన ఆరోగ్యకరమైన మునగాకు పొడి.',
    spiceLevel: 2,
    spiceLabel: 'Earthy & Mild',
    spiceLabelTe: 'ఆరోగ్యకరమైన రుచి',
    rating: 4.9,
    reviewCount: 334,
    prices: { '250g': 219, '500g': 409, '1kg': 779 },
    image: IMG_PODI_GREEN,
    imageAlt: 'Homemade Drumstick Leaves Munagaku Podi',
    visualKind: 'photo',
    bowlColor: '#4B7A3F',
    bowlAccent: '#86B368',
    pairings: ['dal-rice', 'travel-snacks'],
    isBestseller: true,
    oilType: 'Dry-Roasted · Zero Oil',
    oilTypeTe: 'నూనె లేకుండా వేయించినది',
  },
  {
    id: 'alasandalu-podi',
    name: 'Alasandalu Podi (Cowpea Podi)',
    nameTe: 'అలసందల పొడి',
    shortName: 'Alasandalu Podi',
    category: 'podis',
    categoryLabel: 'Podis',
    categoryLabelTe: 'పొడులు',
    keyIngredient: 'Roasted Black-Eyed Peas',
    keyIngredientTe: 'దోరగా వేయించిన అలసందలు',
    description:
      'Traditional Rayalaseema-style protein-rich roasted cowpea powder spiced with dry red chillies and cumin.',
    descriptionTe:
      'దోరగా వేయించిన అలసందలు, ఎండుమిర్చి మరియు జీలకర్రతో చేసిన సంప్రదాయ బలవర్ధకమైన అలసందల పొడి.',
    spiceLevel: 3,
    spiceLabel: 'Nutty & Medium',
    spiceLabelTe: 'కమ్మని కారం',
    rating: 4.8,
    reviewCount: 162,
    prices: { '250g': 199, '500g': 379, '1kg': 719 },
    image: IMG_PODI_KARAM,
    imageAlt: 'Homemade Alasandalu Cowpea Podi',
    visualKind: 'photo',
    bowlColor: '#B57B42',
    bowlAccent: '#D9A96C',
    pairings: ['dal-rice', 'parathas'],
    oilType: 'Dry-Roasted · Zero Oil',
    oilTypeTe: 'నూనె లేకుండా వేయించినది',
  },
  {
    id: 'mint-podi',
    name: 'Mint Podi (Pudina Podi)',
    nameTe: 'పుదీనా పొడి',
    shortName: 'Mint Podi',
    category: 'podis',
    categoryLabel: 'Podis',
    categoryLabelTe: 'పొడులు',
    keyIngredient: 'Crisp Dried Mint & Urad Dal',
    keyIngredientTe: 'తాజా పుదీనా & మినపప్పు',
    description:
      'Refreshing aromatic pudina leaves blended with roasted lentils, tamarind, and mild red chillies.',
    descriptionTe:
      'సువాసనభరితమైన పుదీనా ఆకులను పప్పులు మరియు తేలికపాటి కారంతో కలిపి చేసిన పుదీనా పొడి.',
    spiceLevel: 2,
    spiceLabel: 'Herbal & Fresh',
    spiceLabelTe: 'తాజా సువాసన',
    rating: 4.8,
    reviewCount: 174,
    prices: { '250g': 199, '500g': 379, '1kg': 719 },
    image: IMG_PODI_GREEN,
    imageAlt: 'Homemade Mint Pudina Podi',
    visualKind: 'photo',
    bowlColor: '#37734B',
    bowlAccent: '#6DAE7D',
    pairings: ['dal-rice', 'curd-rice'],
    oilType: 'Dry-Roasted · Zero Oil',
    oilTypeTe: 'నూనె లేకుండా వేయించినది',
  },
  {
    id: 'sesame-podi',
    name: 'Sesame Podi (Nuvvula Podi)',
    nameTe: 'నువ్వుల పొడి',
    shortName: 'Sesame Podi',
    category: 'podis',
    categoryLabel: 'Podis',
    categoryLabelTe: 'పొడులు',
    keyIngredient: 'Toasted White Sesame & Chilli',
    keyIngredientTe: 'వేయించిన తెల్ల నువ్వులు',
    description:
      'Calcium-rich toasted sesame seeds coarsely ground with garlic, cumin, and Guntur chillies for steamed rice or idlis.',
    descriptionTe:
      'దోరగా వేయించిన తెల్ల నువ్వులు, వెల్లుల్లి మరియు జీలకర్రతో చేసిన కమ్మని నువ్వుల పొడి.',
    spiceLevel: 3,
    spiceLabel: 'Rich & Nutty',
    spiceLabelTe: 'కమ్మని నువ్వుల రుచి',
    rating: 4.9,
    reviewCount: 287,
    prices: { '250g': 209, '500g': 389, '1kg': 739 },
    image: IMG_PODI_GOLDEN,
    imageAlt: 'Homemade Sesame Nuvvula Podi',
    visualKind: 'photo',
    bowlColor: '#C99846',
    bowlAccent: '#EBC574',
    pairings: ['dal-rice', 'parathas'],
    oilType: 'Dry-Roasted · Zero Oil',
    oilTypeTe: 'నూనె లేకుండా వేయించినది',
  },
  {
    id: 'peanut-podi',
    name: 'Peanut Podi (Palli Podi)',
    nameTe: 'వేరుశెనగ పొడి',
    shortName: 'Peanut Podi',
    category: 'podis',
    categoryLabel: 'Podis',
    categoryLabelTe: 'పొడులు',
    keyIngredient: 'Slow-Roasted Groundnuts',
    keyIngredientTe: 'వేయించిన వేరుశెనగ పప్పులు',
    description:
      'Crunchy slow-roasted peanuts pounded coarsely with red chilli, cumin, and garlic—irresistible on dosas and hot rice.',
    descriptionTe:
      'దోరగా వేయించిన వేరుశెనగ పప్పులు, వెల్లుల్లి మరియు కారంతో దంచిన కరకరలాడే వేరుశెనగ పొడి.',
    spiceLevel: 3,
    spiceLabel: 'Crunchy & Spiced',
    spiceLabelTe: 'కమ్మని కారం',
    rating: 4.9,
    reviewCount: 356,
    prices: { '250g': 199, '500g': 369, '1kg': 699 },
    image: IMG_PODI_KARAM,
    imageAlt: 'Homemade Peanut Palli Podi',
    visualKind: 'photo',
    bowlColor: '#B86E35',
    bowlAccent: '#E09D60',
    pairings: ['dal-rice', 'parathas', 'travel-snacks'],
    isBestseller: true,
    oilType: 'Dry-Roasted · Zero Oil',
    oilTypeTe: 'నూనె లేకుండా వేయించినది',
  },
  {
    id: 'curry-leaves-karam-podi',
    name: 'Curry Leaves Karam Podi',
    nameTe: 'కరివేపాకు కారం పొడి',
    shortName: 'Curry Karam Podi',
    category: 'podis',
    categoryLabel: 'Podis',
    categoryLabelTe: 'పొడులు',
    keyIngredient: 'Curry Leaves & Guntur Red Chilli',
    keyIngredientTe: 'కరివేపాకు & గుంటూరు ఎండుమిర్చి',
    description:
      'A spicier, bolder version of curry leaves podi with extra sun-dried Guntur chillies and garlic.',
    descriptionTe:
      'ఎక్కువ గుంటూరు మిర్చి మరియు వెల్లుల్లితో చేసిన ఘాటైన కరివేపాకు కారం పొడి.',
    spiceLevel: 4,
    spiceLabel: 'Spicy & Herbal',
    spiceLabelTe: 'ఘాటైన కారం',
    rating: 4.8,
    reviewCount: 221,
    prices: { '250g': 209, '500g': 389, '1kg': 739 },
    image: IMG_PODI_GREEN,
    imageAlt: 'Homemade Curry Leaves Karam Podi',
    visualKind: 'photo',
    bowlColor: '#7A351E',
    bowlAccent: '#4B7A3F',
    pairings: ['dal-rice', 'parathas'],
    oilType: 'Dry-Roasted · Zero Oil',
    oilTypeTe: 'నూనె లేకుండా వేయించినది',
  },
  {
    id: 'karam-podi',
    name: 'Karam Podi (Idli & Rice Podi)',
    nameTe: 'కారం పొడి',
    shortName: 'Karam Podi',
    category: 'podis',
    categoryLabel: 'Podis',
    categoryLabelTe: 'పొడులు',
    keyIngredient: 'Guntur Chilli, Lentils & Garlic',
    keyIngredientTe: 'గుంటూరు మిర్చి, పప్పులు & వెల్లుల్లి',
    description:
      'The iconic fiery Andhra gunpowder podi—essential over steaming idlis, crispy dosas, or ghee-laced rice.',
    descriptionTe:
      'ఇడ్లీ, దోశ మరియు వేడి అన్నంలో నెయ్యితో తినడానికి అద్భుతంగా ఉండే అసలైన తెలుగు కారం పొడి.',
    spiceLevel: 5,
    spiceLabel: 'Classic Fiery',
    spiceLabelTe: 'మంచి ఘాటు',
    rating: 4.9,
    reviewCount: 445,
    prices: { '250g': 189, '500g': 349, '1kg': 659 },
    image: IMG_PODI_KARAM,
    imageAlt: 'Homemade Andhra Karam Podi',
    visualKind: 'photo',
    bowlColor: '#B81D18',
    bowlAccent: '#E04D2B',
    pairings: ['dal-rice', 'parathas', 'travel-snacks'],
    isBestseller: true,
    oilType: 'Dry-Roasted · Zero Oil',
    oilTypeTe: 'నూనె లేకుండా వేయించినది',
  },
  {
    id: 'mango-podi',
    name: 'Mango Podi (Mamidikaya Podi)',
    nameTe: 'మామిడి పొడి',
    shortName: 'Mango Podi',
    category: 'podis',
    categoryLabel: 'Podis',
    categoryLabelTe: 'పొడులు',
    keyIngredient: 'Sun-Dried Raw Mango Strips',
    keyIngredientTe: 'ఎండబెట్టిన పచ్చి మామిడి ముక్కలు',
    description:
      'Zesty sun-dried raw mango ground with roasted lentils, fenugreek, and red chillies for instant tang.',
    descriptionTe:
      'ఎండబెట్టిన పచ్చి మామిడి ముక్కలను పప్పులు మరియు కారంతో కలిపి చేసిన పుల్లని మామిడి పొడి.',
    spiceLevel: 3,
    spiceLabel: 'Tangy & Bright',
    spiceLabelTe: 'పులుపు & కారం',
    rating: 4.8,
    reviewCount: 158,
    prices: { '250g': 209, '500g': 389, '1kg': 739 },
    image: IMG_PODI_GOLDEN,
    imageAlt: 'Homemade Sun-Dried Mango Podi',
    visualKind: 'photo',
    bowlColor: '#D48A1D',
    bowlAccent: '#F5B841',
    pairings: ['dal-rice', 'curd-rice'],
    oilType: 'Dry-Roasted · Zero Oil',
    oilTypeTe: 'నూనె లేకుండా వేయించినది',
  },
  {
    id: 'ajwain-podi',
    name: 'Ajwain Podi (Vamu Podi)',
    nameTe: 'వాము పొడి',
    shortName: 'Ajwain Podi',
    category: 'podis',
    categoryLabel: 'Podis',
    categoryLabelTe: 'పొడులు',
    keyIngredient: 'Roasted Carom Seeds & Cumin',
    keyIngredientTe: 'వేయించిన వాము & జీలకర్ర',
    description:
      'Soothing digestive spice powder combining warm roasted carom seeds, pepper, cumin, and mild lentils.',
    descriptionTe:
      'జీర్ణశక్తికి ఎంతో మేలు చేసే వేయించిన వాము, జీలకర్ర మరియు మిరియాలతో చేసిన కమ్మని వాము పొడి.',
    spiceLevel: 2,
    spiceLabel: 'Warm & Digestive',
    spiceLabelTe: 'వెచ్చని సువాసన',
    rating: 4.8,
    reviewCount: 184,
    prices: { '250g': 219, '500g': 409, '1kg': 779 },
    image: IMG_PODI_GOLDEN,
    imageAlt: 'Homemade Ajwain Vamu Podi',
    visualKind: 'photo',
    bowlColor: '#9E7438',
    bowlAccent: '#C9A25B',
    pairings: ['dal-rice', 'curd-rice'],
    oilType: 'Dry-Roasted · Zero Oil',
    oilTypeTe: 'నూనె లేకుండా వేయించినది',
  },
  {
    id: 'dry-fruits-podi',
    name: 'Dry Fruits Podi',
    nameTe: 'డ్రై ఫ్రూట్స్ పొడి',
    shortName: 'Dry Fruits Podi',
    category: 'podis',
    categoryLabel: 'Podis',
    categoryLabelTe: 'పొడులు',
    keyIngredient: 'Almonds, Cashews & Pistachios',
    keyIngredientTe: 'బాదం, జీడిపప్పు & పిస్తా',
    description:
      'Wholesome nutrient-dense blend of dry-roasted almonds, cashews, pistachios, and cardamom—great for kids and milk.',
    descriptionTe:
      'దోరగా వేయించిన బాదం, జీడిపప్పు, పిస్తా మరియు యాలకులతో పిల్లలు, పెద్దలకు ఎంతో బలాన్నిచ్చే డ్రై ఫ్రూట్స్ పొడి.',
    spiceLevel: 1,
    spiceLabel: 'Mild & Rich',
    spiceLabelTe: 'తియ్యని పోషకం',
    rating: 5.0,
    reviewCount: 278,
    prices: { '250g': 349, '500g': 669, '1kg': 1289 },
    image: IMG_PODI_GOLDEN,
    imageAlt: 'Homemade Dry Fruits Podi powder',
    visualKind: 'photo',
    bowlColor: '#C49A5C',
    bowlAccent: '#E7C98F',
    pairings: ['travel-snacks', 'parathas'],
    isBestseller: true,
    oilType: 'Dry-Roasted · No Sugar Added',
    oilTypeTe: 'చక్కెర లేని పోషక పొడి',
  },

  // =========================================================================
  // 3. LEAFY & HERB CHUTNEYS (ఆకు కూరల పచ్చళ్ళు) — 9 Fresh Herb Chutneys
  // =========================================================================
  {
    id: 'gongura-chutney',
    name: 'Gongura Chutney',
    nameTe: 'గోంగూర పచ్చడి (రోటి పచ్చడి)',
    shortName: 'Gongura Chutney',
    category: 'chutneys',
    categoryLabel: 'Leafy Chutneys',
    categoryLabelTe: 'ఆకు కూరల పచ్చళ్ళు',
    keyIngredient: 'Fresh Red Gongura Leaves',
    keyIngredientTe: 'తాజా ఎర్ర గోంగూర ఆకులు',
    description:
      'Freshly ground homestyle gongura roti pachadi with roasted cumin, coriander seeds, and crisp garlic tempering.',
    descriptionTe:
      'తాజా గోంగూర ఆకులను ధనియాలు, జీలకర్ర మరియు వెల్లుల్లి తాలింపుతో చేసిన నోరూరించే రోటి పచ్చడి.',
    spiceLevel: 4,
    spiceLabel: 'Tangy & Spicy',
    spiceLabelTe: 'పులుపు & కారం',
    rating: 4.9,
    reviewCount: 312,
    prices: { '250g': 229, '500g': 429, '1kg': 799 },
    image: IMG_GONGURA,
    imageAlt: 'Fresh Gongura Chutney jar',
    visualKind: 'photo',
    pairings: ['dal-rice', 'curd-rice'],
    isBestseller: true,
    oilType: 'Cold-Pressed Sesame Oil',
    oilTypeTe: 'గానుగ నువ్వుల నూనె',
  },
  {
    id: 'drumstick-leaves-chutney',
    name: 'Drumstick Leaves Chutney',
    nameTe: 'మునగాకు పచ్చడి',
    shortName: 'Drumstick Chutney',
    category: 'chutneys',
    categoryLabel: 'Leafy Chutneys',
    categoryLabelTe: 'ఆకు కూరల పచ్చళ్ళు',
    keyIngredient: 'Tender Moringa Leaves',
    keyIngredientTe: 'లేత మునగాకు & పల్లీలు',
    description:
      'Superfood moringa leaves gently sautéed and stone-ground with tamarind, roasted dals, and garlic.',
    descriptionTe:
      'లేత మునగాకును చింతపండు, వేయించిన పప్పులు మరియు వెల్లుల్లితో చేసిన పోషకాల మునగాకు పచ్చడి.',
    spiceLevel: 3,
    spiceLabel: 'Earthy & Mild',
    spiceLabelTe: 'కమ్మని రుచి',
    rating: 4.8,
    reviewCount: 184,
    prices: { '250g': 229, '500g': 429, '1kg': 799 },
    image: IMG_GONGURA,
    imageAlt: 'Fresh Drumstick Leaves Munagaku Chutney',
    visualKind: 'photo',
    pairings: ['dal-rice', 'curd-rice'],
    oilType: 'Cold-Pressed Groundnut Oil',
    oilTypeTe: 'గానుగ వేరుశెనగ నూనె',
  },
  {
    id: 'curry-leaves-chutney',
    name: 'Curry Leaves Chutney',
    nameTe: 'కరివేపాకు పచ్చడి',
    shortName: 'Curry Leaf Chutney',
    category: 'chutneys',
    categoryLabel: 'Leafy Chutneys',
    categoryLabelTe: 'ఆకు కూరల పచ్చళ్ళు',
    keyIngredient: 'Fresh Aromatic Curry Leaves',
    keyIngredientTe: 'తాజా కరివేపాకు & చింతపండు',
    description:
      'Rich emerald curry leaf chutney balanced with tamarind, jaggery, and urad dal tempering.',
    descriptionTe:
      'తాజా కరివేపాకును చింతపండు, కొద్దిగా బెల్లం మరియు మినపప్పు తాలింపుతో చేసిన కరివేపాకు పచ్చడి.',
    spiceLevel: 3,
    spiceLabel: 'Aromatic & Tangy',
    spiceLabelTe: 'సువాసన & పులుపు',
    rating: 4.9,
    reviewCount: 226,
    prices: { '250g': 229, '500g': 429, '1kg': 799 },
    image: IMG_GONGURA,
    imageAlt: 'Fresh Curry Leaves Chutney jar',
    visualKind: 'photo',
    pairings: ['dal-rice', 'parathas'],
    oilType: 'Cold-Pressed Sesame Oil',
    oilTypeTe: 'గానుగ నువ్వుల నూనె',
  },
  {
    id: 'fenugreek-leaves-chutney',
    name: 'Fenugreek Leaves Chutney',
    nameTe: 'మెంతికూర పచ్చడి',
    shortName: 'Methi Chutney',
    category: 'chutneys',
    categoryLabel: 'Leafy Chutneys',
    categoryLabelTe: 'ఆకు కూరల పచ్చళ్ళు',
    keyIngredient: 'Fresh Methi Leaves & Garlic',
    keyIngredientTe: 'తాజా మెంతికూర & వెల్లుల్లి',
    description:
      'Savory sautéed fenugreek greens mellowed with tamarind, roasted sesame, and red chilli tempering.',
    descriptionTe:
      'తాజా మెంతికూరను నువ్వులు, చింతపండు మరియు వెల్లుల్లి తాలింపుతో చేసిన రుచికరమైన మెంతికూర పచ్చడి.',
    spiceLevel: 3,
    spiceLabel: 'Savory & Warm',
    spiceLabelTe: 'మంచి సువాసన',
    rating: 4.8,
    reviewCount: 149,
    prices: { '250g': 219, '500g': 409, '1kg': 769 },
    image: IMG_GONGURA,
    imageAlt: 'Fresh Fenugreek Methi Leaves Chutney',
    visualKind: 'photo',
    pairings: ['dal-rice', 'parathas'],
    oilType: 'Cold-Pressed Groundnut Oil',
    oilTypeTe: 'గానుగ వేరుశెనగ నూనె',
  },
  {
    id: 'spinach-chutney',
    name: 'Spinach Chutney',
    nameTe: 'పాలకూర పచ్చడి',
    shortName: 'Spinach Chutney',
    category: 'chutneys',
    categoryLabel: 'Leafy Chutneys',
    categoryLabelTe: 'ఆకు కూరల పచ్చళ్ళు',
    keyIngredient: 'Tender Palak Leaves & Cumin',
    keyIngredientTe: 'లేత పాలకూర & జీలకర్ర',
    description:
      'Velvety home-cooked spinach chutney brightened with green chilli, roasted cumin, and fragrant garlic.',
    descriptionTe:
      'లేత పాలకూరను జీలకర్ర, వెల్లుల్లి మరియు కమ్మని తాలింపుతో చేసిన ఆరోగ్యకరమైన పాలకూర పచ్చడి.',
    spiceLevel: 2,
    spiceLabel: 'Mild & Wholesome',
    spiceLabelTe: 'తేలికపాటి కారం',
    rating: 4.7,
    reviewCount: 134,
    prices: { '250g': 219, '500g': 409, '1kg': 769 },
    image: IMG_GONGURA,
    imageAlt: 'Fresh Spinach Palak Chutney',
    visualKind: 'photo',
    pairings: ['dal-rice', 'curd-rice'],
    oilType: 'Cold-Pressed Groundnut Oil',
    oilTypeTe: 'గానుగ వేరుశెనగ నూనె',
  },
  {
    id: 'amaranth-leaves-chutney',
    name: 'Amaranth Leaves Chutney',
    nameTe: 'తోటకూర పచ్చడి',
    shortName: 'Thotakura Chutney',
    category: 'chutneys',
    categoryLabel: 'Leafy Chutneys',
    categoryLabelTe: 'ఆకు కూరల పచ్చళ్ళు',
    keyIngredient: 'Fresh Thotakura & Red Chilli',
    keyIngredientTe: 'తాజా తోటకూర & ఎండుమిర్చి',
    description:
      'Traditional Telugu amaranth greens slow-cooked with tamarind, garlic, and crisp mustard tempering.',
    descriptionTe:
      'తాజా తోటకూరను చింతపండు, ఎండుమిర్చి మరియు ఆవాల తాలింపుతో చేసిన సంప్రదాయ తోటకూర పచ్చడి.',
    spiceLevel: 3,
    spiceLabel: 'Homestyle Mild',
    spiceLabelTe: 'ఇంటి వంట రుచి',
    rating: 4.8,
    reviewCount: 128,
    prices: { '250g': 219, '500g': 409, '1kg': 769 },
    image: IMG_GONGURA,
    imageAlt: 'Fresh Amaranth Thotakura Chutney',
    visualKind: 'photo',
    pairings: ['dal-rice', 'curd-rice'],
    oilType: 'Cold-Pressed Groundnut Oil',
    oilTypeTe: 'గానుగ వేరుశెనగ నూనె',
  },
  {
    id: 'malabar-spinach-chutney',
    name: 'Malabar Spinach Chutney',
    nameTe: 'బచ్చలికూర పచ్చడి',
    shortName: 'Bachali Chutney',
    category: 'chutneys',
    categoryLabel: 'Leafy Chutneys',
    categoryLabelTe: 'ఆకు కూరల పచ్చళ్ళు',
    keyIngredient: 'Fresh Bachali Leaves & Tamarind',
    keyIngredientTe: 'తాజా బచ్చలికూర & చింతపండు',
    description:
      'Silky, rustic Malabar spinach chutney balanced with tangy tamarind and nutty roasted chana dal.',
    descriptionTe:
      'లేత బచ్చలికూరను చింతపండు మరియు వేయించిన శనగపప్పు తాలింపుతో చేసిన కమ్మని బచ్చలికూర పచ్చడి.',
    spiceLevel: 2,
    spiceLabel: 'Smooth & Mild',
    spiceLabelTe: 'మృదువైన రుచి',
    rating: 4.8,
    reviewCount: 119,
    prices: { '250g': 219, '500g': 409, '1kg': 769 },
    image: IMG_GONGURA,
    imageAlt: 'Fresh Malabar Spinach Bachali Chutney',
    visualKind: 'photo',
    pairings: ['dal-rice', 'curd-rice'],
    oilType: 'Cold-Pressed Groundnut Oil',
    oilTypeTe: 'గానుగ వేరుశెనగ నూనె',
  },
  {
    id: 'coriander-chutney',
    name: 'Coriander Chutney',
    nameTe: 'కొత్తిమీర పచ్చడి',
    shortName: 'Coriander Chutney',
    category: 'chutneys',
    categoryLabel: 'Leafy Chutneys',
    categoryLabelTe: 'ఆకు కూరల పచ్చళ్ళు',
    keyIngredient: 'Bunch-Fresh Coriander & Tamarind',
    keyIngredientTe: 'తాజా కొత్తిమీర & చింతపండు',
    description:
      'Vibrant citrusy coriander leaves ground with tamarind, jaggery, and roasted methi—delicious with rice or dosas.',
    descriptionTe:
      'తాజా కొత్తిమీర, చింతపండు, బెల్లం మరియు మెంతి తాలింపుతో చేసిన కమ్మని కొత్తిమీర నిల్వ పచ్చడి.',
    spiceLevel: 3,
    spiceLabel: 'Zesty & Fresh',
    spiceLabelTe: 'తాజా సువాసన',
    rating: 4.9,
    reviewCount: 245,
    prices: { '250g': 229, '500g': 429, '1kg': 799 },
    image: IMG_GONGURA,
    imageAlt: 'Fresh Coriander Kothimeera Chutney',
    visualKind: 'photo',
    pairings: ['parathas', 'dal-rice'],
    oilType: 'Cold-Pressed Sesame Oil',
    oilTypeTe: 'గానుగ నువ్వుల నూనె',
  },
  {
    id: 'mint-chutney',
    name: 'Mint Chutney',
    nameTe: 'పుదీనా పచ్చడి',
    shortName: 'Mint Chutney',
    category: 'chutneys',
    categoryLabel: 'Leafy Chutneys',
    categoryLabelTe: 'ఆకు కూరల పచ్చళ్ళు',
    keyIngredient: 'Garden-Fresh Mint Leaves',
    keyIngredientTe: 'తాజా పుదీనా ఆకులు',
    description:
      'Cooling garden mint slow-cooked with tamarind, roasted coriander seeds, and garlic for lasting shelf freshness.',
    descriptionTe:
      'తాజా పుదీనా ఆకులను ధనియాలు, చింతపండు మరియు వెల్లుల్లితో చేసిన ఘుమఘుమలాడే పుదీనా పచ్చడి.',
    spiceLevel: 3,
    spiceLabel: 'Cooling & Tangy',
    spiceLabelTe: 'తాజా పులుపు',
    rating: 4.9,
    reviewCount: 218,
    prices: { '250g': 229, '500g': 429, '1kg': 799 },
    image: IMG_GONGURA,
    imageAlt: 'Fresh Mint Pudina Chutney',
    visualKind: 'photo',
    pairings: ['parathas', 'curd-rice'],
    oilType: 'Cold-Pressed Sesame Oil',
    oilTypeTe: 'గానుగ నువ్వుల నూనె',
  },

  // =========================================================================
  // 4. NON-VEG PICKLES (నాన్ వెజ్ పచ్చళ్ళు) — 5 Artisanal Meat & Seafood Pickles
  // =========================================================================
  {
    id: 'mutton-pickle',
    name: 'Mutton Pickle',
    nameTe: 'మటన్ పచ్చడి',
    shortName: 'Mutton Pickle',
    category: 'non-veg',
    categoryLabel: 'Non-Veg Pickles',
    categoryLabelTe: 'నాన్ వెజ్ పచ్చళ్ళు',
    keyIngredient: 'Tender Boneless Mutton & Garam Masala',
    keyIngredientTe: 'లేత బోన్‌లెస్ మటన్ & మసాలా',
    description:
      'Succulent boneless mutton pieces slow-cooked with freshly roasted Telugu garam masala, ginger-garlic, and lemon.',
    descriptionTe:
      'లేత బోన్‌లెస్ మటన్ ముక్కలను ఇంట్లో చేసిన గరం మసాలా, అల్లం వెల్లుల్లి మరియు నిమ్మరసంతో చేసిన రాయల్ మటన్ పచ్చడి.',
    spiceLevel: 4,
    spiceLabel: 'Rich & Spicy',
    spiceLabelTe: 'మసాలా కారం',
    rating: 5.0,
    reviewCount: 342,
    prices: { '250g': 449, '500g': 859, '1kg': 1649 },
    image: IMG_NONVEG_MEAT,
    imageAlt: 'Homemade Andhra Boneless Mutton Pickle',
    visualKind: 'photo',
    pairings: ['dal-rice', 'parathas'],
    isBestseller: true,
    isNonVeg: true,
    oilType: 'Cold-Pressed Groundnut Oil',
    oilTypeTe: 'గానుగ వేరుశెనగ నూనె',
  },
  {
    id: 'chicken-pickle',
    name: 'Chicken Pickle',
    nameTe: 'చికెన్ పచ్చడి',
    shortName: 'Chicken Pickle',
    category: 'non-veg',
    categoryLabel: 'Non-Veg Pickles',
    categoryLabelTe: 'నాన్ వెజ్ పచ్చళ్ళు',
    keyIngredient: 'Boneless Chicken & Guntur Chilli',
    keyIngredientTe: 'బోన్‌లెస్ చికెన్ & గుంటూరు కారం',
    description:
      'Crispy-tender boneless chicken nuggets steeped in aromatic cloves, cinnamon, roasted coriander, and tangy lemon.',
    descriptionTe:
      'దోరగా వేయించిన బోన్‌లెస్ చికెన్ ముక్కలను సుగంధ మసాలాలు, గుంటూరు కారం మరియు నిమ్మరసంతో చేసిన చికెన్ పచ్చడి.',
    spiceLevel: 4,
    spiceLabel: 'Bold & Savory',
    spiceLabelTe: 'ఘుమఘుమలాడే కారం',
    rating: 4.9,
    reviewCount: 418,
    prices: { '250g': 349, '500g': 669, '1kg': 1279 },
    image: IMG_NONVEG_MEAT,
    imageAlt: 'Homemade Andhra Chicken Pickle jar',
    visualKind: 'photo',
    pairings: ['dal-rice', 'parathas', 'travel-snacks'],
    isBestseller: true,
    isNonVeg: true,
    oilType: 'Cold-Pressed Groundnut Oil',
    oilTypeTe: 'గానుగ వేరుశెనగ నూనె',
  },
  {
    id: 'fish-pickle',
    name: 'Fish Pickle',
    nameTe: 'చేపల పచ్చడి',
    shortName: 'Fish Pickle',
    category: 'non-veg',
    categoryLabel: 'Non-Veg Pickles',
    categoryLabelTe: 'నాన్ వెజ్ పచ్చళ్ళు',
    keyIngredient: 'Boneless Korameenu / Seer Fish',
    keyIngredientTe: 'తాజా ముళ్ళు లేని చేప ముక్కలు',
    description:
      'Coastal Andhra style boneless fish cubes marinated in mustard, fenugreek, garlic, and fragrant curry leaves.',
    descriptionTe:
      'కోస్తా ఆంధ్ర శైలిలో ముళ్ళు లేని చేప ముక్కలను ఆవపిండి, వెల్లుల్లి మరియు కరివేపాకుతో చేసిన చేపల పచ్చడి.',
    spiceLevel: 4,
    spiceLabel: 'Coastal Spice',
    spiceLabelTe: 'కోస్తా కారం',
    rating: 4.9,
    reviewCount: 224,
    prices: { '250g': 399, '500g': 759, '1kg': 1449 },
    image: IMG_NONVEG_PRAWNS,
    imageAlt: 'Homemade Coastal Andhra Fish Pickle',
    visualKind: 'photo',
    pairings: ['dal-rice', 'curd-rice'],
    isNonVeg: true,
    oilType: 'Cold-Pressed Groundnut Oil',
    oilTypeTe: 'గానుగ వేరుశెనగ నూనె',
  },
  {
    id: 'prawns-pickle',
    name: 'Prawns Pickle',
    nameTe: 'రొయ్యల పచ్చడి',
    shortName: 'Prawns Pickle',
    category: 'non-veg',
    categoryLabel: 'Non-Veg Pickles',
    categoryLabelTe: 'నాన్ వెజ్ పచ్చళ్ళు',
    keyIngredient: 'Fresh Deveined Coastal Prawns',
    keyIngredientTe: 'తాజా శుభ్రం చేసిన రొయ్యలు',
    description:
      'Juicy coastal prawns pan-seared and infused with house-ground masala, ginger-garlic, and zesty lemon juice.',
    descriptionTe:
      'తాజా రొయ్యలను అల్లం వెల్లుల్లి, ఇంట్లో దంచిన మసాలా మరియు నిమ్మరసంతో చేసిన నోరూరించే రొయ్యల పచ్చడి.',
    spiceLevel: 4,
    spiceLabel: 'Zesty & Fiery',
    spiceLabelTe: 'ఘాటైన రుచి',
    rating: 5.0,
    reviewCount: 368,
    prices: { '250g': 429, '500g': 819, '1kg': 1569 },
    image: IMG_NONVEG_PRAWNS,
    imageAlt: 'Homemade Andhra Prawns Pickle jar',
    visualKind: 'photo',
    pairings: ['dal-rice', 'parathas'],
    isBestseller: true,
    isNonVeg: true,
    oilType: 'Cold-Pressed Groundnut Oil',
    oilTypeTe: 'గానుగ వేరుశెనగ నూనె',
  },
  {
    id: 'country-chicken-pickle',
    name: 'Country Chicken Pickle (Natukodi)',
    nameTe: 'నాటుకోడి పచ్చడి',
    shortName: 'Natukodi Pickle',
    category: 'non-veg',
    categoryLabel: 'Non-Veg Pickles',
    categoryLabelTe: 'నాన్ వెజ్ పచ్చళ్ళు',
    keyIngredient: 'Free-Range Natukodi & Whole Spices',
    keyIngredientTe: 'అసలైన నాటుకోడి & మసాలాలు',
    description:
      'Authentic farm-raised country chicken slow-simmered in village spices, black pepper, and fresh curry leaves.',
    descriptionTe:
      'అసలైన నాటుకోడి ముక్కలను పల్లెటూరి మసాలాలు, మిరియాలు మరియు తాజా కరివేపాకుతో చేసిన నాటుకోడి పచ్చడి.',
    spiceLevel: 5,
    spiceLabel: 'Village Fiery',
    spiceLabelTe: 'పల్లెటూరి ఘాటు',
    rating: 5.0,
    reviewCount: 289,
    prices: { '250g': 439, '500g': 839, '1kg': 1599 },
    image: IMG_NONVEG_MEAT,
    imageAlt: 'Homemade Natukodi Country Chicken Pickle',
    visualKind: 'photo',
    pairings: ['dal-rice', 'parathas'],
    isNonVeg: true,
    oilType: 'Cold-Pressed Groundnut Oil',
    oilTypeTe: 'గానుగ వేరుశెనగ నూనె',
  },

  // =========================================================================
  // 5. SNACKS (స్నాక్స్) — 2 Crispy Traditional Tea-Time Snacks
  // =========================================================================
  {
    id: 'kara-boondi',
    name: 'Boondi (Kara Boondi)',
    nameTe: 'బూంది',
    shortName: 'Boondi',
    category: 'snacks',
    categoryLabel: 'Snacks',
    categoryLabelTe: 'స్నాక్స్',
    keyIngredient: 'Gram Flour, Peanuts & Curry Leaves',
    keyIngredientTe: 'శనగపిండి, పల్లీలు & కరివేపాకు',
    description:
      'Light, airy golden besan boondi tossed with crunchy roasted peanuts, crisp curry leaves, and mild chilli-garlic dust.',
    descriptionTe:
      'కరకరలాడే శనగపిండి బూందిలో వేయించిన వేరుశెనగలు, కరివేపాకు మరియు తేలికపాటి కారం కలిపిన కారా బూంది.',
    spiceLevel: 2,
    spiceLabel: 'Crunchy & Mild',
    spiceLabelTe: 'కరకరలాడే రుచి',
    rating: 4.9,
    reviewCount: 318,
    prices: { '250g': 169, '500g': 319, '1kg': 599 },
    image: IMG_SNACKS,
    imageAlt: 'Homemade Crispy Kara Boondi snack',
    visualKind: 'photo',
    bowlColor: '#F2A918',
    bowlAccent: '#C96B14',
    pairings: ['travel-snacks', 'curd-rice'],
    isBestseller: true,
    oilType: 'Fresh Groundnut Oil',
    oilTypeTe: 'తాజా వేరుశెనగ నూనె',
  },
  {
    id: 'homemade-mixture',
    name: 'Mixture (Madras / Andhra Mixture)',
    nameTe: 'మిక్చర్',
    shortName: 'Mixture',
    category: 'snacks',
    categoryLabel: 'Snacks',
    categoryLabelTe: 'స్నాక్స్',
    keyIngredient: 'Sev, Boondi, Poha & Roasted Nuts',
    keyIngredientTe: 'కారపూస, బూంది, అటుకులు & పల్లీలు',
    description:
      'Crunchy tea-time classic combining thin sev, crispy boondi, flattened rice, roasted chana, peanuts, and curry leaves.',
    descriptionTe:
      'సన్న కారపూస, బూంది, వేయించిన అటుకులు, పల్లీలు మరియు కరివేపాకుతో చేసిన అద్భుతమైన ఇంటి మిక్చర్.',
    spiceLevel: 3,
    spiceLabel: 'Savory Crunch',
    spiceLabelTe: 'కమ్మని కరకర',
    rating: 4.9,
    reviewCount: 364,
    prices: { '250g': 179, '500g': 339, '1kg': 639 },
    image: IMG_SNACKS,
    imageAlt: 'Homemade Crispy Mixture snack',
    visualKind: 'photo',
    bowlColor: '#E08B1B',
    bowlAccent: '#B81D18',
    pairings: ['travel-snacks', 'curd-rice'],
    isBestseller: true,
    oilType: 'Fresh Groundnut Oil',
    oilTypeTe: 'తాజా వేరుశెనగ నూనె',
  },
];

export const MINI_TASTING_UPSELL: MiniUpsellProduct = {
  id: 'mini-mango-100g',
  name: 'Mini Mango Avakaya Jar',
  nameTe: 'మినీ మామిడికాయ ఆవకాయ జార్',
  weight: '100g',
  price: 129,
  description:
    'Pocket-sized glass jar of our bestseller — ideal for lunchboxes or trying before gifting.',
  descriptionTe:
    'లంచ్‌బాక్స్‌లకు లేదా రుచి చూడటానికి సరైన 100g మినీ మామిడికాయ పచ్చడి జార్.',
  image: IMG_MANGO,
  imageAlt: 'Mini 100g tasting jar of Mango Avakaya Pickle',
};

export const MEAL_PAIRINGS: MealPairing[] = [
  {
    key: 'dal-rice',
    title: 'Hot Dal & Rice',
    titleTe: 'వేడి పప్పు & అన్నం',
    subtitle: 'Comfort staple',
    subtitleTe: 'రోజువారీ భోజనం',
    note: 'A dollop of warm ghee meets sharp Mango Avakaya, Curry Leaves Podi, or Mutton Pickle.',
    noteTe: 'వేడి అన్నంలో నెయ్యితో పాటు మామిడికాయ ఆవకాయ, కరివేపాకు పొడి లేదా గోంగూర అద్భుతం.',
    accentBg: 'bg-[#FFF3CC]',
    recommendedIds: ['mango-pickle', 'curry-leaves-podi', 'gongura-pickle'],
  },
  {
    key: 'parathas',
    title: 'Stuffed Parathas & Tiffins',
    titleTe: 'పరాఠాలు & టిఫిన్స్',
    subtitle: 'Breakfast favourite',
    subtitleTe: 'అల్పాహారం జోడీ',
    note: 'Flaky parathas, dosas, and idlis elevated with Karam Podi, Ginger Pickle, or Prawns Pickle.',
    noteTe: 'ఇడ్లీ, దోశ మరియు పరాఠాలకు కారం పొడి, అల్లం పచ్చడి లేదా వెల్లుల్లి పచ్చడి సరిజోడీ.',
    accentBg: 'bg-[#FFEBD2]',
    recommendedIds: ['karam-podi', 'ginger-pickle', 'garlic-pickle'],
  },
  {
    key: 'curd-rice',
    title: 'Curd Rice',
    titleTe: 'పెరుగు అన్నం',
    subtitle: 'Cooling contrast',
    subtitleTe: 'చల్లని రుచి',
    note: 'Velvety homemade curd balanced by tangy Lemon, Amla, Raw Tamarind, or crunchy Boondi.',
    noteTe: 'చల్లని పెరుగు అన్నానికి నిమ్మకాయ, ఉసిరికాయ, చింతకాయ పచ్చడి లేదా కరకరలాడే బూంది సూపర్.',
    accentBg: 'bg-[#FDECE8]',
    recommendedIds: ['lemon-pickle', 'amla-pickle', 'raw-tamarind-pickle'],
  },
  {
    key: 'travel-snacks',
    title: 'Travel & Tea-Time',
    titleTe: 'ప్రయాణం & టీ టైమ్',
    subtitle: 'Zero-mess favourites',
    subtitleTe: 'ప్రయాణపు స్నాక్స్',
    note: 'Crisp homemade Boondi, Mixture, Dry Fruits Podi, and spill-free Peanut Podi for every journey.',
    noteTe: 'ప్రయాణాలకు మరియు సాయంత్రం టీతో బూంది, మిక్చర్, డ్రై ఫ్రూట్స్ పొడి మరియు వేరుశెనగ పొడి.',
    accentBg: 'bg-[#F8F0D8]',
    recommendedIds: ['kara-boondi', 'homemade-mixture', 'dry-fruits-podi'],
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Meenakshi Sundaram',
    city: 'Bengaluru',
    cityTe: 'బెంగళూరు',
    rating: 5,
    picklePurchased: 'Mango Pickle & Curry Leaves Podi',
    picklePurchasedTe: 'మామిడికాయ పచ్చడి & కరివేపాకు పొడి',
    quote:
      'The moment I opened the Avakaya jar and Curry Leaves Podi, the aroma took me straight back to my grandmother’s kitchen in Vijayawada. Ordering 2 days in advance guarantees true homemade freshness.',
    quoteTe:
      'మామిడికాయ పచ్చడి మరియు కరివేపాకు పొడి మూత తెరవగానే విజయవాడలోని అమ్మమ్మ ఇల్లు గుర్తొచ్చింది. 2 రోజులు ముందుగా ఆర్డర్ చేయడం వల్ల అంత తాజాగా వచ్చింది.',
    date: '2 weeks ago',
  },
  {
    id: 'rev-2',
    name: 'Rohan Deshmukh',
    city: 'Hyderabad',
    cityTe: 'హైదరాబాద్',
    rating: 5,
    picklePurchased: 'Prawns Pickle & Natukodi Pickle',
    picklePurchasedTe: 'రొయ్యల పచ్చడి & నాటుకోడి పచ్చడి',
    quote:
      'Ordered the Prawns and Country Chicken pickles for a weekend family get-together. Tender pieces, zero excess oil, and authentic Guntur spice—everyone asked for the WhatsApp number.',
    quoteTe:
      'కుటుంబ వేడుక కోసం రొయ్యల పచ్చడి మరియు నాటుకోడి పచ్చడి తెప్పించాము. ముక్కలు చాలా మెత్తగా, అచ్చమైన ఇంటి మసాలాతో అద్భుతంగా ఉన్నాయి.',
    date: '3 weeks ago',
  },
  {
    id: 'rev-3',
    name: 'Ananya Rao',
    city: 'Visakhapatnam',
    cityTe: 'విశాఖపట్నం',
    rating: 5,
    picklePurchased: 'Munagaku Podi, Boondi & Mixture',
    picklePurchasedTe: 'మునగాకు పొడి, బూంది & మిక్చర్',
    quote:
      'My kids love the Dry Fruits Podi and crispy homemade Mixture, and my parents swear by the Drumstick Leaves Podi and Gongura Chutney. Truly made with love.',
    quoteTe:
      'మా పిల్లలకు డ్రై ఫ్రూట్స్ పొడి, మిక్చర్ చాలా ఇష్టం. మా అమ్మానాన్నలకు మునగాకు పొడి, గోంగూర పచ్చడి ఎంతగానో నచ్చాయి. నిజంగా ప్రేమతో చేసిన రుచి.',
    date: '1 month ago',
  },
];
