import {
  CATEGORIES,
  PRODUCT_IMAGE_PRESETS,
  PRODUCTS,
  type CategoryKey,
  type PairingKey,
  type Product,
} from '../data/catalog';

export const CATALOG_STORAGE_KEY = 'druvika_kitchen_catalog_v1';

export type AdminStockFilter = 'all' | 'in-stock' | 'out-of-stock' | 'bestsellers';
export type AdminSortOption =
  | 'default'
  | 'name-asc'
  | 'price-asc'
  | 'price-desc'
  | 'spice-desc';

export interface ProductDraft {
  name: string;
  nameTe: string;
  shortName: string;
  category: Exclude<CategoryKey, 'all'>;
  keyIngredient: string;
  keyIngredientTe: string;
  description: string;
  descriptionTe: string;
  spiceLevel: 1 | 2 | 3 | 4 | 5;
  spiceLabel: string;
  spiceLabelTe: string;
  price250g: number;
  price500g: number;
  price1kg: number;
  image: string;
  imageAlt: string;
  pairings: PairingKey[];
  isBestseller: boolean;
  isNonVeg: boolean;
  inStock: boolean;
  oilType: string;
  oilTypeTe: string;
}

export interface ProductValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ProductDraft, string>>;
}

export interface AdminFilterOptions {
  category: CategoryKey;
  stockFilter: AdminStockFilter;
  searchQuery: string;
  sortBy: AdminSortOption;
}

export interface CatalogStats {
  total: number;
  inStockCount: number;
  outOfStockCount: number;
  bestsellerCount: number;
  byCategory: Record<CategoryKey, number>;
}

const DEFAULT_SPICE_LABELS: Record<1 | 2 | 3 | 4 | 5, { en: string; te: string }> = {
  1: { en: 'Mild & Rich', te: 'తక్కువ కారం' },
  2: { en: 'Aromatic Mild', te: 'తేలికపాటి కారం' },
  3: { en: 'Medium Spice', te: 'మధ్యస్థ కారం' },
  4: { en: 'Spicy & Tangy', te: 'మంచి కారం' },
  5: { en: 'Extra Fiery', te: 'ఘాటైన కారం' },
};

export function getCategoryMeta(category: Exclude<CategoryKey, 'all'>): {
  label: string;
  labelTe: string;
} {
  const found = CATEGORIES.find((c) => c.key === category);
  return found
    ? { label: found.label, labelTe: found.labelTe }
    : { label: 'Pickles', labelTe: 'పచ్చళ్ళు' };
}

export function createEmptyProductDraft(
  defaultCategory: Exclude<CategoryKey, 'all'> = 'pickles'
): ProductDraft {
  return {
    name: '',
    nameTe: '',
    shortName: '',
    category: defaultCategory,
    keyIngredient: '',
    keyIngredientTe: '',
    description: '',
    descriptionTe: '',
    spiceLevel: 3,
    spiceLabel: DEFAULT_SPICE_LABELS[3].en,
    spiceLabelTe: DEFAULT_SPICE_LABELS[3].te,
    price250g: 249,
    price500g: 469,
    price1kg: 889,
    image: PRODUCT_IMAGE_PRESETS[0].src,
    imageAlt: '',
    pairings: ['dal-rice'],
    isBestseller: false,
    isNonVeg: defaultCategory === 'non-veg',
    inStock: true,
    oilType:
      defaultCategory === 'podis'
        ? 'Dry-Roasted · Zero Oil'
        : 'Cold-Pressed Sesame Oil',
    oilTypeTe:
      defaultCategory === 'podis'
        ? 'నూనె లేకుండా వేయించినది'
        : 'గానుగ నువ్వుల నూనె',
  };
}

export function productToDraft(product: Product): ProductDraft {
  return {
    name: product.name,
    nameTe: product.nameTe,
    shortName: product.shortName,
    category: product.category,
    keyIngredient: product.keyIngredient,
    keyIngredientTe: product.keyIngredientTe,
    description: product.description,
    descriptionTe: product.descriptionTe,
    spiceLevel: product.spiceLevel,
    spiceLabel: product.spiceLabel,
    spiceLabelTe: product.spiceLabelTe,
    price250g: product.prices['250g'],
    price500g: product.prices['500g'],
    price1kg: product.prices['1kg'],
    image: product.image,
    imageAlt: product.imageAlt,
    pairings: [...product.pairings],
    isBestseller: Boolean(product.isBestseller),
    isNonVeg: Boolean(product.isNonVeg),
    inStock: product.inStock !== false,
    oilType: product.oilType,
    oilTypeTe: product.oilTypeTe,
  };
}

export function validateProductDraft(
  draft: ProductDraft
): ProductValidationResult {
  const errors: Partial<Record<keyof ProductDraft, string>> = {};

  if (draft.name.trim().length < 2) {
    errors.name = 'Enter an English product name (at least 2 characters).';
  }
  if (draft.nameTe.trim().length < 2) {
    errors.nameTe = 'Enter a Telugu name (or transliteration).';
  }
  if (draft.keyIngredient.trim().length < 2) {
    errors.keyIngredient = 'Enter the primary ingredient highlight.';
  }
  if (draft.description.trim().length < 10) {
    errors.description = 'Add a short tasting description (at least 10 characters).';
  }
  if (!Number.isFinite(draft.price250g) || draft.price250g <= 0) {
    errors.price250g = '250g price must be greater than ₹0.';
  }
  if (!Number.isFinite(draft.price500g) || draft.price500g <= 0) {
    errors.price500g = '500g price must be greater than ₹0.';
  }
  if (!Number.isFinite(draft.price1kg) || draft.price1kg <= 0) {
    errors.price1kg = '1kg price must be greater than ₹0.';
  }
  if (!draft.image.trim()) {
    errors.image = 'Select a studio photo or upload a product image.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function slugifyProductId(name: string, existingIds: Set<string>): string {
  const base =
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'custom-item';

  if (!existingIds.has(base)) {
    return base;
  }

  let suffix = 2;
  while (existingIds.has(`${base}-${suffix}`)) {
    suffix += 1;
  }
  return `${base}-${suffix}`;
}

function buildProductFromDraft(
  id: string,
  draft: ProductDraft,
  existing?: Product
): Product {
  const categoryMeta = getCategoryMeta(draft.category);
  const trimmedName = draft.name.trim();
  const trimmedNameTe = draft.nameTe.trim();
  const defaultSpice = DEFAULT_SPICE_LABELS[draft.spiceLevel];

  return {
    id,
    name: trimmedName,
    nameTe: trimmedNameTe,
    shortName: draft.shortName.trim() || trimmedName,
    category: draft.category,
    categoryLabel: categoryMeta.label,
    categoryLabelTe: categoryMeta.labelTe,
    keyIngredient: draft.keyIngredient.trim(),
    keyIngredientTe: draft.keyIngredientTe.trim() || draft.keyIngredient.trim(),
    description: draft.description.trim(),
    descriptionTe: draft.descriptionTe.trim() || draft.description.trim(),
    spiceLevel: draft.spiceLevel,
    spiceLabel: draft.spiceLabel.trim() || defaultSpice.en,
    spiceLabelTe: draft.spiceLabelTe.trim() || defaultSpice.te,
    rating: existing?.rating ?? 5.0,
    reviewCount: existing?.reviewCount ?? 1,
    prices: {
      '250g': Math.round(draft.price250g),
      '500g': Math.round(draft.price500g),
      '1kg': Math.round(draft.price1kg),
    },
    image: draft.image.trim(),
    imageAlt: draft.imageAlt.trim() || `Homemade ${trimmedName}`,
    visualKind: 'photo',
    bowlColor: existing?.bowlColor,
    bowlAccent: existing?.bowlAccent,
    pairings: draft.pairings.length > 0 ? [...draft.pairings] : ['dal-rice'],
    isBestseller: draft.isBestseller,
    isNonVeg: draft.isNonVeg,
    inStock: draft.inStock,
    oilType: draft.oilType.trim() || 'Cold-Pressed Sesame Oil',
    oilTypeTe: draft.oilTypeTe.trim() || 'గానుగ నువ్వుల నూనె',
  };
}

export function createProduct(
  catalog: Product[],
  draft: ProductDraft
): { catalog: Product[]; created: Product } {
  const existingIds = new Set(catalog.map((p) => p.id));
  const id = slugifyProductId(draft.name, existingIds);
  const created = buildProductFromDraft(id, draft);
  return {
    catalog: [created, ...catalog],
    created,
  };
}

export function updateProduct(
  catalog: Product[],
  id: string,
  draft: ProductDraft
): Product[] {
  return catalog.map((item) =>
    item.id === id ? buildProductFromDraft(id, draft, item) : item
  );
}

export function deleteProduct(catalog: Product[], id: string): Product[] {
  return catalog.filter((item) => item.id !== id);
}

export function duplicateProduct(
  catalog: Product[],
  id: string
): { catalog: Product[]; duplicated: Product | null } {
  const source = catalog.find((item) => item.id === id);
  if (!source) {
    return { catalog, duplicated: null };
  }
  const existingIds = new Set(catalog.map((p) => p.id));
  const newId = slugifyProductId(`${source.name} copy`, existingIds);
  const duplicated: Product = {
    ...source,
    id: newId,
    name: `${source.name} (Copy)`,
    nameTe: `${source.nameTe} (కాపీ)`,
    prices: { ...source.prices },
    pairings: [...source.pairings],
  };

  const index = catalog.findIndex((item) => item.id === id);
  const next = [...catalog];
  next.splice(index + 1, 0, duplicated);
  return { catalog: next, duplicated };
}

export function toggleProductStock(catalog: Product[], id: string): Product[] {
  return catalog.map((item) =>
    item.id === id ? { ...item, inStock: item.inStock === false } : item
  );
}

export function toggleProductBestseller(
  catalog: Product[],
  id: string
): Product[] {
  return catalog.map((item) =>
    item.id === id ? { ...item, isBestseller: !item.isBestseller } : item
  );
}

export function computeCatalogStats(products: Product[]): CatalogStats {
  const byCategory: Record<CategoryKey, number> = {
    all: products.length,
    pickles: 0,
    podis: 0,
    chutneys: 0,
    'non-veg': 0,
    snacks: 0,
  };

  let inStockCount = 0;
  let outOfStockCount = 0;
  let bestsellerCount = 0;

  for (const item of products) {
    byCategory[item.category] = (byCategory[item.category] ?? 0) + 1;
    if (item.inStock === false) {
      outOfStockCount += 1;
    } else {
      inStockCount += 1;
    }
    if (item.isBestseller) {
      bestsellerCount += 1;
    }
  }

  return {
    total: products.length,
    inStockCount,
    outOfStockCount,
    bestsellerCount,
    byCategory,
  };
}

export function filterAdminProducts(
  products: Product[],
  options: AdminFilterOptions
): Product[] {
  const query = options.searchQuery.trim().toLowerCase();

  const filtered = products.filter((item) => {
    if (options.category !== 'all' && item.category !== options.category) {
      return false;
    }

    if (options.stockFilter === 'in-stock' && item.inStock === false) {
      return false;
    }
    if (options.stockFilter === 'out-of-stock' && item.inStock !== false) {
      return false;
    }
    if (options.stockFilter === 'bestsellers' && !item.isBestseller) {
      return false;
    }

    if (query) {
      const haystack = [
        item.id,
        item.name,
        item.nameTe,
        item.keyIngredient,
        item.keyIngredientTe,
        item.categoryLabel,
        item.categoryLabelTe,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }

    return true;
  });

  if (options.sortBy === 'default') {
    return filtered;
  }

  return [...filtered].sort((a, b) => {
    switch (options.sortBy) {
      case 'name-asc':
        return a.name.localeCompare(b.name);
      case 'price-asc':
        return a.prices['250g'] - b.prices['250g'];
      case 'price-desc':
        return b.prices['250g'] - a.prices['250g'];
      case 'spice-desc':
        return b.spiceLevel - a.spiceLevel || a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });
}

export function loadStoredCatalog(): Product[] {
  try {
    const raw = window.localStorage.getItem(CATALOG_STORAGE_KEY);
    if (!raw) return PRODUCTS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as Product[];
    }
    return PRODUCTS;
  } catch {
    return PRODUCTS;
  }
}

export function saveStoredCatalog(products: Product[]): void {
  try {
    window.localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(products));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetStoredCatalog(): Product[] {
  try {
    window.localStorage.removeItem(CATALOG_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
  return PRODUCTS;
}
