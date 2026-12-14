import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Check, ImagePlus, Upload, X } from 'lucide-react';
import {
  CATEGORIES,
  MEAL_PAIRINGS,
  PRODUCT_IMAGE_PRESETS,
  type CategoryKey,
  type PairingKey,
  type Product,
} from '../data/catalog';
import {
  createEmptyProductDraft,
  productToDraft,
  validateProductDraft,
  type ProductDraft,
} from '../utils/adminLogic';
import { ChiliIcon } from './BrandMotifs';

interface AdminProductDrawerProps {
  open: boolean;
  editingProduct: Product | null;
  defaultCategory?: Exclude<CategoryKey, 'all'>;
  onClose: () => void;
  onSave: (draft: ProductDraft, editingId: string | null) => void;
}

const EDITABLE_CATEGORIES = CATEGORIES.filter(
  (c): c is { key: Exclude<CategoryKey, 'all'>; label: string; labelTe: string } =>
    c.key !== 'all'
);

export function AdminProductDrawer({
  open,
  editingProduct,
  defaultCategory = 'pickles',
  onClose,
  onSave,
}: AdminProductDrawerProps) {
  const [draft, setDraft] = useState<ProductDraft>(() =>
    editingProduct
      ? productToDraft(editingProduct)
      : createEmptyProductDraft(defaultCategory)
  );
  const [errors, setErrors] = useState<
    Partial<Record<keyof ProductDraft, string>>
  >({});

  useEffect(() => {
    if (!open) return;
    setDraft(
      editingProduct
        ? productToDraft(editingProduct)
        : createEmptyProductDraft(defaultCategory)
    );
    setErrors({});
  }, [open, editingProduct, defaultCategory]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const isEditing = Boolean(editingProduct);

  const updateField = <K extends keyof ProductDraft>(
    field: K,
    value: ProductDraft[K]
  ) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const togglePairing = (pairing: PairingKey) => {
    setDraft((prev) => {
      const exists = prev.pairings.includes(pairing);
      const next = exists
        ? prev.pairings.filter((p) => p !== pairing)
        : [...prev.pairings, pairing];
      return { ...prev, pairings: next.length > 0 ? next : prev.pairings };
    });
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField('image', reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateProductDraft(draft);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    onSave(draft, editingProduct?.id ?? null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={isEditing ? `Edit ${editingProduct?.name}` : 'Add new product'}
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-[#2C1606]/45 backdrop-blur-[2px]"
      />

      <div className="relative z-10 w-full max-w-2xl bg-[#FFFDF8] h-full flex flex-col border-l border-[#E7DAC1] shadow-2xl">
        {/* Drawer Header */}
        <div className="px-6 py-4 bg-white border-b border-[#E7DAC1] flex items-center justify-between gap-4 shrink-0">
          <div>
            <p className="text-xs font-semibold text-[#B81D18]">
              {isEditing ? 'Update Menu Item' : 'Create Menu Item'}
            </p>
            <h2 className="font-display font-bold text-xl text-[#4A250A] mt-0.5">
              {isEditing ? editingProduct?.name : 'Add New Product'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product editor"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#4A250A] hover:bg-[#F7EFE0] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form */}
        <form
          id="admin-product-form"
          onSubmit={handleSubmit}
          noValidate
          className="flex-1 overflow-y-auto px-6 py-5 space-y-6"
        >
          {/* Section 1: Bilingual Identity */}
          <section className="space-y-4">
            <h3 className="text-sm font-semibold text-[#4A250A] border-b border-[#EFE3CC] pb-2">
              1. Basic Details (English & Telugu)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="prod-name-en"
                  className="block text-xs font-semibold text-[#4A250A] mb-1.5"
                >
                  Product Name (English) *
                </label>
                <input
                  id="prod-name-en"
                  type="text"
                  value={draft.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="e.g. Gongura Mutton Special"
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-white border border-[#DECBA8] text-sm text-[#4A250A] placeholder:text-[#9D7A58] focus:outline-2 focus:outline-[#B81D18]"
                />
                {errors.name && (
                  <p role="alert" className="mt-1 text-xs text-[#B81D18]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="prod-name-te"
                  className="block text-xs font-semibold text-[#4A250A] mb-1.5"
                >
                  Product Name (తెలుగు) *
                </label>
                <input
                  id="prod-name-te"
                  type="text"
                  value={draft.nameTe}
                  onChange={(e) => updateField('nameTe', e.target.value)}
                  placeholder="ఉదా: గోంగూర మటన్ పచ్చడి"
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-white border border-[#DECBA8] text-sm text-[#4A250A] placeholder:text-[#9D7A58] focus:outline-2 focus:outline-[#B81D18]"
                />
                {errors.nameTe && (
                  <p role="alert" className="mt-1 text-xs text-[#B81D18]">
                    {errors.nameTe}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="prod-category"
                  className="block text-xs font-semibold text-[#4A250A] mb-1.5"
                >
                  Category *
                </label>
                <select
                  id="prod-category"
                  value={draft.category}
                  onChange={(e) => {
                    const nextCat = e.target.value as Exclude<CategoryKey, 'all'>;
                    updateField('category', nextCat);
                    if (nextCat === 'non-veg') {
                      updateField('isNonVeg', true);
                    }
                  }}
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-white border border-[#DECBA8] text-sm text-[#4A250A] focus:outline-2 focus:outline-[#B81D18]"
                >
                  {EDITABLE_CATEGORIES.map((cat) => (
                    <option key={cat.key} value={cat.key}>
                      {cat.label} ({cat.labelTe})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="prod-key-ingredient"
                  className="block text-xs font-semibold text-[#4A250A] mb-1.5"
                >
                  Key Ingredient (English) *
                </label>
                <input
                  id="prod-key-ingredient"
                  type="text"
                  value={draft.keyIngredient}
                  onChange={(e) => updateField('keyIngredient', e.target.value)}
                  placeholder="e.g. Raw Mango & Mustard Masala"
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-white border border-[#DECBA8] text-sm text-[#4A250A] placeholder:text-[#9D7A58] focus:outline-2 focus:outline-[#B81D18]"
                />
                {errors.keyIngredient && (
                  <p role="alert" className="mt-1 text-xs text-[#B81D18]">
                    {errors.keyIngredient}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="prod-key-ingredient-te"
                className="block text-xs font-semibold text-[#4A250A] mb-1.5"
              >
                Key Ingredient (తెలుగు — optional)
              </label>
              <input
                id="prod-key-ingredient-te"
                type="text"
                value={draft.keyIngredientTe}
                onChange={(e) => updateField('keyIngredientTe', e.target.value)}
                placeholder="ఉదా: పచ్చి మామిడికాయ & ఆవపిండి"
                className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-white border border-[#DECBA8] text-sm text-[#4A250A] placeholder:text-[#9D7A58]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="prod-desc-en"
                  className="block text-xs font-semibold text-[#4A250A] mb-1.5"
                >
                  Description (English) *
                </label>
                <textarea
                  id="prod-desc-en"
                  rows={3}
                  value={draft.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  placeholder="Short appetizing tasting note..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#DECBA8] text-sm text-[#4A250A] placeholder:text-[#9D7A58] focus:outline-2 focus:outline-[#B81D18]"
                />
                {errors.description && (
                  <p role="alert" className="mt-1 text-xs text-[#B81D18]">
                    {errors.description}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="prod-desc-te"
                  className="block text-xs font-semibold text-[#4A250A] mb-1.5"
                >
                  Description (తెలుగు — optional)
                </label>
                <textarea
                  id="prod-desc-te"
                  rows={3}
                  value={draft.descriptionTe}
                  onChange={(e) => updateField('descriptionTe', e.target.value)}
                  placeholder="తెలుగులో సంక్షిప్త వివరణ..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#DECBA8] text-sm text-[#4A250A] placeholder:text-[#9D7A58]"
                />
              </div>
            </div>
          </section>

          {/* Section 2: Pricing by Pack Weight */}
          <section className="space-y-4">
            <h3 className="text-sm font-semibold text-[#4A250A] border-b border-[#EFE3CC] pb-2">
              2. Pricing by Pack Weight (₹ INR)
            </h3>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label
                  htmlFor="prod-price-250"
                  className="block text-xs font-semibold text-[#4A250A] mb-1.5"
                >
                  250g Price (₹) *
                </label>
                <input
                  id="prod-price-250"
                  type="number"
                  min={1}
                  step={1}
                  value={draft.price250g}
                  onChange={(e) =>
                    updateField('price250g', Number(e.target.value))
                  }
                  className="w-full min-h-[42px] px-3 py-2 rounded-lg bg-white border border-[#DECBA8] text-sm font-semibold text-[#4A250A] tabular-nums"
                />
                {errors.price250g && (
                  <p role="alert" className="mt-1 text-xs text-[#B81D18]">
                    {errors.price250g}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="prod-price-500"
                  className="block text-xs font-semibold text-[#4A250A] mb-1.5"
                >
                  500g Price (₹) *
                </label>
                <input
                  id="prod-price-500"
                  type="number"
                  min={1}
                  step={1}
                  value={draft.price500g}
                  onChange={(e) =>
                    updateField('price500g', Number(e.target.value))
                  }
                  className="w-full min-h-[42px] px-3 py-2 rounded-lg bg-white border border-[#DECBA8] text-sm font-semibold text-[#4A250A] tabular-nums"
                />
                {errors.price500g && (
                  <p role="alert" className="mt-1 text-xs text-[#B81D18]">
                    {errors.price500g}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="prod-price-1kg"
                  className="block text-xs font-semibold text-[#4A250A] mb-1.5"
                >
                  1kg Price (₹) *
                </label>
                <input
                  id="prod-price-1kg"
                  type="number"
                  min={1}
                  step={1}
                  value={draft.price1kg}
                  onChange={(e) =>
                    updateField('price1kg', Number(e.target.value))
                  }
                  className="w-full min-h-[42px] px-3 py-2 rounded-lg bg-white border border-[#DECBA8] text-sm font-semibold text-[#4A250A] tabular-nums"
                />
                {errors.price1kg && (
                  <p role="alert" className="mt-1 text-xs text-[#B81D18]">
                    {errors.price1kg}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Section 3: Spice, Oil & Inventory Flags */}
          <section className="space-y-4">
            <h3 className="text-sm font-semibold text-[#4A250A] border-b border-[#EFE3CC] pb-2">
              3. Spice Level, Oil & Storefront Flags
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="block text-xs font-semibold text-[#4A250A] mb-1.5">
                  Spice Level ({draft.spiceLevel} / 5)
                </span>
                <div
                  role="group"
                  aria-label="Select spice level from 1 to 5"
                  className="flex items-center gap-1.5"
                >
                  {([1, 2, 3, 4, 5] as const).map((level) => {
                    const active = draft.spiceLevel === level;
                    return (
                      <button
                        key={level}
                        type="button"
                        aria-pressed={active}
                        onClick={() => updateField('spiceLevel', level)}
                        className={`h-10 flex-1 rounded-lg border text-xs font-semibold inline-flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#4A250A] border-[#4A250A] text-[#FFF9E6]'
                            : 'bg-white border-[#DECBA8] text-[#4A250A] hover:border-[#B81D18]'
                        }`}
                      >
                        <ChiliIcon filled={level <= draft.spiceLevel} className="w-3.5 h-3.5" />
                        <span className="tabular-nums">{level}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="prod-oil-type"
                  className="block text-xs font-semibold text-[#4A250A] mb-1.5"
                >
                  Oil / Preparation Note
                </label>
                <input
                  id="prod-oil-type"
                  type="text"
                  value={draft.oilType}
                  onChange={(e) => updateField('oilType', e.target.value)}
                  placeholder="Cold-Pressed Sesame Oil"
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-white border border-[#DECBA8] text-sm text-[#4A250A]"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-[#4A250A] mb-2">
                Best Meal Pairings
              </span>
              <div className="flex flex-wrap gap-2">
                {MEAL_PAIRINGS.map((pairing) => {
                  const selected = draft.pairings.includes(pairing.key);
                  return (
                    <button
                      key={pairing.key}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => togglePairing(pairing.key)}
                      className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#B81D18] border-[#B81D18] text-[#FFF9E6]'
                          : 'bg-white border-[#DECBA8] text-[#4A250A] hover:border-[#B81D18]'
                      }`}
                    >
                      {pairing.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-1">
              <label className="inline-flex items-center gap-2 text-sm font-medium text-[#4A250A] cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.inStock}
                  onChange={(e) => updateField('inStock', e.target.checked)}
                  className="w-4 h-4 accent-[#2E6B3E]"
                />
                <span>In Stock & Orderable</span>
              </label>

              <label className="inline-flex items-center gap-2 text-sm font-medium text-[#4A250A] cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.isBestseller}
                  onChange={(e) => updateField('isBestseller', e.target.checked)}
                  className="w-4 h-4 accent-[#B81D18]"
                />
                <span>Featured Bestseller</span>
              </label>

              <label className="inline-flex items-center gap-2 text-sm font-medium text-[#4A250A] cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.isNonVeg}
                  onChange={(e) => updateField('isNonVeg', e.target.checked)}
                  className="w-4 h-4 accent-[#B81D18]"
                />
                <span>Non-Veg Item</span>
              </label>
            </div>
          </section>

          {/* Section 4: Studio Photo Picker & Upload */}
          <section className="space-y-4">
            <h3 className="text-sm font-semibold text-[#4A250A] border-b border-[#EFE3CC] pb-2">
              4. Product Photography
            </h3>

            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <div className="w-36 aspect-[4/3] rounded-xl overflow-hidden border border-[#DECBA8] bg-[#F8EED8] shrink-0">
                {draft.image ? (
                  <img
                    src={draft.image}
                    alt={draft.name || 'Product preview'}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[#8B6240]">
                    <ImagePlus className="w-6 h-6" />
                  </div>
                )}
              </div>

              <div className="flex-1 w-full space-y-2.5">
                <label className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-white border border-[#DECBA8] hover:border-[#4A250A] text-xs font-semibold text-[#4A250A] cursor-pointer transition-colors">
                  <Upload className="w-4 h-4 text-[#B81D18]" />
                  <span>Upload Custom Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="sr-only"
                  />
                </label>

                <div>
                  <label
                    htmlFor="prod-image-url"
                    className="block text-xs font-medium text-[#7C4F2C] mb-1"
                  >
                    Or paste image path / URL
                  </label>
                  <input
                    id="prod-image-url"
                    type="text"
                    value={draft.image}
                    onChange={(e) => updateField('image', e.target.value)}
                    className="w-full min-h-[38px] px-3 py-1.5 rounded-lg bg-white border border-[#DECBA8] text-xs text-[#4A250A] font-mono"
                  />
                </div>
                {errors.image && (
                  <p role="alert" className="text-xs text-[#B81D18]">
                    {errors.image}
                  </p>
                )}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#4A250A] mb-2">
                Choose from Druvika’s Studio Library
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                {PRODUCT_IMAGE_PRESETS.map((preset) => {
                  const selected = draft.image === preset.src;
                  return (
                    <button
                      key={preset.src}
                      type="button"
                      onClick={() => updateField('image', preset.src)}
                      className={`group relative rounded-lg overflow-hidden border text-left transition-all cursor-pointer ${
                        selected
                          ? 'border-[#B81D18] ring-2 ring-[#B81D18]/40'
                          : 'border-[#E5D5B7] hover:border-[#4A250A]'
                      }`}
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-[#F8EED8]">
                        <img
                          src={preset.src}
                          alt={preset.label}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="px-1.5 py-1 text-[11px] font-medium text-[#4A250A] truncate bg-white">
                        {preset.label}
                      </p>
                      {selected && (
                        <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#B81D18] text-[#FFF9E6] flex items-center justify-center">
                          <Check className="w-3 h-3" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        </form>

        {/* Sticky Footer */}
        <div className="px-6 py-4 bg-white border-t border-[#E7DAC1] flex items-center justify-end gap-3 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] px-5 py-2 rounded-lg border border-[#DECBA8] bg-white text-[#4A250A] hover:bg-[#F7EFE0] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="admin-product-form"
            data-testid="admin-save-product"
            className="min-h-[42px] px-6 py-2 rounded-lg bg-[#B81D18] text-[#FFF9E6] hover:bg-[#991612] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            {isEditing ? 'Save Changes' : 'Create Product'}
          </button>
        </div>
      </div>
    </div>
  );
}
