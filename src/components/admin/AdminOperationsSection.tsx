import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Inbox,
  PauseCircle,
  PlayCircle,
  Plus,
  Save,
  Tag,
  Trash2,
} from 'lucide-react';
import {
  validatePromoDraft,
  validateStoreSettings,
  type AdminInquiry,
  type InquiryStatus,
  type InquiryType,
  type PromoCodeRule,
  type PromoDraft,
  type StoreSettings,
} from '../../utils/adminOpsLogic';
import { formatINR } from '../../utils/storeLogic';

interface AdminInquiriesSectionProps {
  inquiries: AdminInquiry[];
  onAddInquiry: (input: {
    type: InquiryType;
    name: string;
    contact: string;
    details: string;
  }) => void;
  onUpdateStatus: (id: string, status: InquiryStatus) => void;
  onDeleteInquiry: (id: string) => void;
}

export function AdminInquiriesSection({
  inquiries,
  onAddInquiry,
  onUpdateStatus,
  onDeleteInquiry,
}: AdminInquiriesSectionProps) {
  const [typeFilter, setTypeFilter] = useState<InquiryType | 'all'>('all');
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [type, setType] = useState<InquiryType>('bulk-gifting');
  const [details, setDetails] = useState('');
  const [error, setError] = useState<string | null>(null);

  const filtered =
    typeFilter === 'all'
      ? inquiries
      : inquiries.filter((i) => i.type === typeFilter);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || contact.trim().length < 5) {
      setError('Enter a contact name and phone/email.');
      return;
    }
    onAddInquiry({ type, name, contact, details: details || 'Manual entry' });
    setName('');
    setContact('');
    setDetails('');
    setError(null);
    setShowAdd(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Filter inquiries by type"
          className="inline-flex items-center p-1 rounded-lg bg-[#EFE6D2] self-start"
        >
          {(
            [
              { key: 'all', label: 'All' },
              { key: 'bulk-gifting', label: 'Bulk & Gifting' },
              { key: 'newsletter', label: 'Spice Club' },
              { key: 'general', label: 'General' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              aria-pressed={typeFilter === tab.key}
              onClick={() => setTypeFilter(tab.key)}
              className={`min-h-[34px] px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                typeFilter === tab.key
                  ? 'bg-white text-[#4A250A] shadow-xs'
                  : 'text-[#7C4F2C] hover:text-[#4A250A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowAdd((prev) => !prev)}
          className="min-h-[40px] px-4 py-2 rounded-lg bg-[#4A250A] text-[#FFF9E6] text-xs font-semibold inline-flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{showAdd ? 'Close Form' : 'Log Inquiry'}</span>
        </button>
      </div>

      {showAdd && (
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-[#E7DAC1] rounded-xl p-5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
        >
          <div className="sm:col-span-3">
            <label
              htmlFor="inq-name"
              className="block text-xs font-semibold text-[#4A250A] mb-1"
            >
              Name *
            </label>
            <input
              id="inq-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contact name"
              className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-[#DECBA8] text-sm"
            />
          </div>
          <div className="sm:col-span-3">
            <label
              htmlFor="inq-contact"
              className="block text-xs font-semibold text-[#4A250A] mb-1"
            >
              Phone or Email *
            </label>
            <input
              id="inq-contact"
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="WhatsApp or email"
              className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-[#DECBA8] text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label
              htmlFor="inq-type"
              className="block text-xs font-semibold text-[#4A250A] mb-1"
            >
              Type
            </label>
            <select
              id="inq-type"
              value={type}
              onChange={(e) => setType(e.target.value as InquiryType)}
              className="w-full min-h-[40px] px-2.5 py-2 rounded-lg border border-[#DECBA8] text-xs"
            >
              <option value="bulk-gifting">Bulk & Gifting</option>
              <option value="newsletter">Spice Club</option>
              <option value="general">General</option>
            </select>
          </div>
          <div className="sm:col-span-3">
            <label
              htmlFor="inq-details"
              className="block text-xs font-semibold text-[#4A250A] mb-1"
            >
              Details
            </label>
            <input
              id="inq-details"
              type="text"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Occasion, jars needed..."
              className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-[#DECBA8] text-sm"
            />
          </div>
          <div className="sm:col-span-1">
            <button
              type="submit"
              className="w-full min-h-[40px] px-3 rounded-lg bg-[#B81D18] text-[#FFF9E6] text-xs font-semibold cursor-pointer"
            >
              Save
            </button>
          </div>
          {error && (
            <p role="alert" className="sm:col-span-12 text-xs text-[#B81D18]">
              {error}
            </p>
          )}
        </form>
      )}

      <section className="bg-white border border-[#E7DAC1] rounded-xl overflow-hidden">
        {filtered.length === 0 ? (
          <div
            data-testid="inquiries-empty-state"
            className="py-16 px-6 text-center"
          >
            <Inbox className="w-10 h-10 text-[#C4A87E] mx-auto mb-3" />
            <h2 className="font-display font-bold text-lg text-[#4A250A]">
              No inquiries or subscribers yet
            </h2>
            <p className="text-sm text-[#7C4F2C] mt-1 max-w-md mx-auto">
              Submissions from the storefront’s Bulk & Gifting modal and Spice
              Club footer signup are captured here automatically.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E7DAC1] bg-[#FDFBF5] text-xs font-semibold text-[#7C4F2C]">
                  <th className="py-3 pl-5 pr-3">Contact</th>
                  <th className="py-3 px-3">Type</th>
                  <th className="py-3 px-3">Details</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 pl-3 pr-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0E6D2] text-sm">
                {filtered.map((inq) => (
                  <tr key={inq.id} className="hover:bg-[#FFFBF0]">
                    <td className="py-3 pl-5 pr-3">
                      <p className="font-semibold text-[#4A250A]">{inq.name}</p>
                      <p className="text-xs text-[#7C4F2C]">{inq.contact}</p>
                    </td>
                    <td className="py-3 px-3">
                      <span className="px-2.5 py-1 rounded-md bg-[#FAF1DC] text-[#6B4223] text-xs font-semibold capitalize">
                        {inq.type.replace('-', ' ')}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-xs text-[#6B4223]">
                      {inq.details}
                    </td>
                    <td className="py-3 px-3">
                      <select
                        value={inq.status}
                        aria-label={`Status for inquiry from ${inq.name}`}
                        onChange={(e) =>
                          onUpdateStatus(inq.id, e.target.value as InquiryStatus)
                        }
                        className="min-h-[32px] px-2.5 py-1 rounded-md border border-[#DECBA8] bg-white text-xs font-semibold text-[#4A250A] cursor-pointer"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="completed">Completed</option>
                      </select>
                    </td>
                    <td className="py-3 pl-3 pr-5 text-right">
                      <button
                        type="button"
                        onClick={() => onDeleteInquiry(inq.id)}
                        aria-label={`Delete inquiry from ${inq.name}`}
                        className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#8B6240] hover:text-[#B81D18] hover:bg-[#FDECEC] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

interface AdminSettingsSectionProps {
  promos: PromoCodeRule[];
  settings: StoreSettings;
  onAddPromo: (draft: PromoDraft) => void;
  onTogglePromo: (code: string) => void;
  onDeletePromo: (code: string) => void;
  onSaveSettings: (next: StoreSettings) => void;
}

export function AdminSettingsSection({
  promos,
  settings,
  onAddPromo,
  onTogglePromo,
  onDeletePromo,
  onSaveSettings,
}: AdminSettingsSectionProps) {
  const [promoDraft, setPromoDraft] = useState<PromoDraft>({
    code: '',
    label: '',
    percentOff: 15,
    minOrderAmount: 0,
  });
  const [promoErrors, setPromoErrors] = useState<
    Partial<Record<keyof PromoDraft, string>>
  >({});

  const [formSettings, setFormSettings] = useState<StoreSettings>(settings);
  const [settingsError, setSettingsError] = useState<string | null>(null);
  const [savedFlag, setSavedFlag] = useState(false);

  const handleCreatePromo = (e: FormEvent) => {
    e.preventDefault();
    const res = validatePromoDraft(promoDraft, promos);
    if (!res.valid) {
      setPromoErrors(res.errors);
      return;
    }
    onAddPromo(promoDraft);
    setPromoDraft({ code: '', label: '', percentOff: 15, minOrderAmount: 0 });
    setPromoErrors({});
  };

  const handleSaveStoreSettings = (e: FormEvent) => {
    e.preventDefault();
    const check = validateStoreSettings(formSettings);
    if (!check.valid) {
      setSettingsError(check.error ?? 'Invalid settings.');
      return;
    }
    setSettingsError(null);
    onSaveSettings(formSettings);
    setSavedFlag(true);
    window.setTimeout(() => setSavedFlag(false), 2500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Promo Codes Manager */}
      <section className="lg:col-span-7 bg-white border border-[#E7DAC1] rounded-xl overflow-hidden flex flex-col">
        <div className="px-5 py-4 border-b border-[#EFE3CC] flex items-center gap-2">
          <Tag className="w-4 h-4 text-[#B81D18]" />
          <div>
            <h2 className="font-display font-bold text-base text-[#4A250A]">
              Promo Codes & Discounts
            </h2>
            <p className="text-xs text-[#7C4F2C]">
              Active codes work immediately inside the storefront cart drawer.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleCreatePromo}
          noValidate
          className="p-5 bg-[#FDFBF5] border-b border-[#EFE3CC] grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
        >
          <div className="sm:col-span-3">
            <label
              htmlFor="promo-code-input"
              className="block text-xs font-semibold text-[#4A250A] mb-1"
            >
              Code
            </label>
            <input
              id="promo-code-input"
              type="text"
              value={promoDraft.code}
              onChange={(e) =>
                setPromoDraft((prev) => ({
                  ...prev,
                  code: e.target.value.toUpperCase(),
                }))
              }
              placeholder="FESTIVE15"
              className="w-full min-h-[38px] px-3 py-1.5 rounded-lg bg-white border border-[#DECBA8] text-xs font-semibold uppercase"
            />
          </div>

          <div className="sm:col-span-4">
            <label
              htmlFor="promo-label-input"
              className="block text-xs font-semibold text-[#4A250A] mb-1"
            >
              Label
            </label>
            <input
              id="promo-label-input"
              type="text"
              value={promoDraft.label}
              onChange={(e) =>
                setPromoDraft((prev) => ({ ...prev, label: e.target.value }))
              }
              placeholder="Festive 15% Off"
              className="w-full min-h-[38px] px-3 py-1.5 rounded-lg bg-white border border-[#DECBA8] text-xs"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="promo-pct-input"
              className="block text-xs font-semibold text-[#4A250A] mb-1"
            >
              % Off
            </label>
            <input
              id="promo-pct-input"
              type="number"
              min={1}
              max={80}
              value={promoDraft.percentOff}
              onChange={(e) =>
                setPromoDraft((prev) => ({
                  ...prev,
                  percentOff: Number(e.target.value) || 0,
                }))
              }
              className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg bg-white border border-[#DECBA8] text-xs tabular-nums"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="promo-min-input"
              className="block text-xs font-semibold text-[#4A250A] mb-1"
            >
              Min ₹
            </label>
            <input
              id="promo-min-input"
              type="number"
              min={0}
              value={promoDraft.minOrderAmount}
              onChange={(e) =>
                setPromoDraft((prev) => ({
                  ...prev,
                  minOrderAmount: Number(e.target.value) || 0,
                }))
              }
              className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg bg-white border border-[#DECBA8] text-xs tabular-nums"
            />
          </div>

          <div className="sm:col-span-1">
            <button
              type="submit"
              data-testid="add-promo-btn"
              className="w-full min-h-[38px] px-2.5 rounded-lg bg-[#B81D18] text-[#FFF9E6] text-xs font-semibold hover:bg-[#991612] cursor-pointer"
            >
              Add
            </button>
          </div>

          {(promoErrors.code ||
            promoErrors.label ||
            promoErrors.percentOff ||
            promoErrors.minOrderAmount) && (
            <p role="alert" className="sm:col-span-12 text-xs text-[#B81D18]">
              {promoErrors.code ??
                promoErrors.label ??
                promoErrors.percentOff ??
                promoErrors.minOrderAmount}
            </p>
          )}
        </form>

        <ul className="divide-y divide-[#F0E6D2]">
          {promos.map((promo) => (
            <li
              key={promo.code}
              className="px-5 py-3.5 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-[#4A250A] tracking-wide">
                    {promo.code}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                      promo.active
                        ? 'bg-[#EAF7EE] text-[#15803D]'
                        : 'bg-[#F3F4F6] text-[#4B5563]'
                    }`}
                  >
                    {promo.active ? 'Active' : 'Paused'}
                  </span>
                </div>
                <p className="text-xs text-[#7C4F2C] mt-0.5 tabular-nums">
                  {promo.label} · {promo.percentOff}% off
                  {promo.minOrderAmount > 0
                    ? ` · Min ${formatINR(promo.minOrderAmount)}`
                    : ''}{' '}
                  · Used {promo.usageCount}×
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => onTogglePromo(promo.code)}
                  aria-label={
                    promo.active
                      ? `Pause promo ${promo.code}`
                      : `Activate promo ${promo.code}`
                  }
                  className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#6B4223] hover:bg-[#FAF4E8] cursor-pointer"
                >
                  {promo.active ? (
                    <PauseCircle className="w-4 h-4" />
                  ) : (
                    <PlayCircle className="w-4 h-4 text-[#15803D]" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onDeletePromo(promo.code)}
                  aria-label={`Delete promo ${promo.code}`}
                  className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#8B6240] hover:text-[#B81D18] hover:bg-[#FDECEC] cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Store Payment & Delivery Configuration */}
      <section className="lg:col-span-5 bg-white border border-[#E7DAC1] rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#EFE3CC]">
          <h2 className="font-display font-bold text-base text-[#4A250A]">
            Payment & Shipping Settings
          </h2>
          <p className="text-xs text-[#7C4F2C] mt-0.5">
            Synced live with the storefront checkout and shipping bar.
          </p>
        </div>

        <form onSubmit={handleSaveStoreSettings} className="p-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="set-free-ship"
                className="block text-xs font-semibold text-[#4A250A] mb-1"
              >
                Free Shipping Above (₹)
              </label>
              <input
                id="set-free-ship"
                type="number"
                min={0}
                value={formSettings.freeShippingThreshold}
                onChange={(e) =>
                  setFormSettings((prev) => ({
                    ...prev,
                    freeShippingThreshold: Number(e.target.value) || 0,
                  }))
                }
                className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-[#DECBA8] text-sm tabular-nums"
              />
            </div>

            <div>
              <label
                htmlFor="set-ship-fee"
                className="block text-xs font-semibold text-[#4A250A] mb-1"
              >
                Standard Shipping Fee (₹)
              </label>
              <input
                id="set-ship-fee"
                type="number"
                min={0}
                value={formSettings.standardShippingFee}
                onChange={(e) =>
                  setFormSettings((prev) => ({
                    ...prev,
                    standardShippingFee: Number(e.target.value) || 0,
                  }))
                }
                className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-[#DECBA8] text-sm tabular-nums"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="set-upi-id"
              className="block text-xs font-semibold text-[#4A250A] mb-1"
            >
              Kitchen UPI ID
            </label>
            <input
              id="set-upi-id"
              type="text"
              value={formSettings.upiId}
              onChange={(e) =>
                setFormSettings((prev) => ({ ...prev, upiId: e.target.value }))
              }
              className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-[#DECBA8] text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="set-phone"
              className="block text-xs font-semibold text-[#4A250A] mb-1"
            >
              WhatsApp / Call Order Desk
            </label>
            <input
              id="set-phone"
              type="text"
              value={formSettings.orderDeskPhone}
              onChange={(e) =>
                setFormSettings((prev) => ({
                  ...prev,
                  orderDeskPhone: e.target.value,
                }))
              }
              className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-[#DECBA8] text-sm tabular-nums"
            />
          </div>

          <fieldset className="space-y-2 pt-1">
            <legend className="text-xs font-semibold text-[#4A250A] mb-1">
              Accepted Payment Methods
            </legend>
            <label className="flex items-center gap-2.5 text-sm text-[#4A250A] cursor-pointer">
              <input
                type="checkbox"
                checked={formSettings.enableUpi}
                onChange={(e) =>
                  setFormSettings((prev) => ({
                    ...prev,
                    enableUpi: e.target.checked,
                  }))
                }
                className="accent-[#B81D18] w-4 h-4"
              />
              <span>UPI / QR / Cards</span>
            </label>
            <label className="flex items-center gap-2.5 text-sm text-[#4A250A] cursor-pointer">
              <input
                type="checkbox"
                checked={formSettings.enableCod}
                onChange={(e) =>
                  setFormSettings((prev) => ({
                    ...prev,
                    enableCod: e.target.checked,
                  }))
                }
                className="accent-[#B81D18] w-4 h-4"
              />
              <span>Cash on Delivery (COD)</span>
            </label>
            <label className="flex items-center gap-2.5 text-sm text-[#4A250A] cursor-pointer">
              <input
                type="checkbox"
                checked={formSettings.enableBankTransfer}
                onChange={(e) =>
                  setFormSettings((prev) => ({
                    ...prev,
                    enableBankTransfer: e.target.checked,
                  }))
                }
                className="accent-[#B81D18] w-4 h-4"
              />
              <span>Direct Bank Transfer (Manual Orders)</span>
            </label>
          </fieldset>

          {settingsError && (
            <p role="alert" className="text-xs text-[#B81D18]">
              {settingsError}
            </p>
          )}

          <div className="pt-2 flex items-center justify-between gap-2">
            {savedFlag ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D]">
                <CheckCircle2 className="w-4 h-4" />
                Saved to storefront
              </span>
            ) : (
              <span />
            )}
            <button
              type="submit"
              data-testid="save-settings-btn"
              className="min-h-[40px] px-4 py-2 rounded-lg bg-[#4A250A] text-[#FFF9E6] hover:bg-[#3A1C07] text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save Settings</span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
