import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  KeyRound,
  Save,
  ShieldCheck,
  Sliders,
} from 'lucide-react';
import {
  PAYMENT_GATEWAY_PROVIDERS,
  validateStoreSettings,
  type PaymentGatewayMode,
  type PaymentGatewayProvider,
  type SettlementCycle,
  type StoreSettings,
} from '../../utils/adminOpsLogic';

interface AdminPaymentGatewayPanelProps {
  settings: StoreSettings;
  onSaveSettings: (next: StoreSettings) => void;
}

export function AdminPaymentGatewayPanel({
  settings,
  onSaveSettings,
}: AdminPaymentGatewayPanelProps) {
  const [draft, setDraft] = useState<StoreSettings>(settings);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [copiedWebhook, setCopiedWebhook] = useState(false);

  useEffect(() => {
    setDraft(settings);
  }, [settings]);

  const activeProviderMeta =
    PAYMENT_GATEWAY_PROVIDERS.find((p) => p.id === draft.gateway.provider) ??
    PAYMENT_GATEWAY_PROVIDERS[0];

  const webhookUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/api/webhooks/payments`
      : '/api/webhooks/payments';

  const updateGateway = <K extends keyof StoreSettings['gateway']>(
    key: K,
    value: StoreSettings['gateway'][K]
  ) => {
    setDraft((prev) => ({
      ...prev,
      gateway: {
        ...prev.gateway,
        [key]: value,
      },
    }));
    if (error) setError(null);
  };

  const handleCopyWebhook = async () => {
    try {
      await navigator.clipboard.writeText(webhookUrl);
      setCopiedWebhook(true);
      window.setTimeout(() => setCopiedWebhook(false), 2000);
    } catch {
      // Ignore clipboard permission errors in headless/restricted frames
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const check = validateStoreSettings(draft);
    if (!check.valid) {
      setError(check.error ?? 'Please check your payment gateway settings.');
      return;
    }
    setError(null);
    onSaveSettings(draft);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      data-testid="payment-gateway-settings-form"
      className="space-y-6"
    >
      {/* Gateway Provider Selection */}
      <section className="bg-white border border-[#E7DAC1] rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#EFE3CC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display font-bold text-base text-[#4A250A]">
              Payment Gateway Provider
            </h2>
            <p className="text-xs text-[#7C4F2C] mt-0.5">
              Choose how Druvika’s Kitchen processes online UPI, card, and COD
              checkouts.
            </p>
          </div>

          {/* Sandbox / Live Mode Switch */}
          <div
            role="group"
            aria-label="Gateway environment mode"
            className="inline-flex items-center p-1 rounded-lg bg-[#EFE6D2] self-start sm:self-auto"
          >
            {(
              [
                { key: 'test', label: 'Test / Sandbox' },
                { key: 'live', label: 'Live Production' },
              ] as Array<{ key: PaymentGatewayMode; label: string }>
            ).map((opt) => {
              const active = draft.gateway.mode === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  data-testid={`gateway-mode-${opt.key}`}
                  aria-pressed={active}
                  onClick={() => updateGateway('mode', opt.key)}
                  className={`min-h-[34px] px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? opt.key === 'live'
                        ? 'bg-[#15803D] text-white'
                        : 'bg-white text-[#4A250A] shadow-xs'
                      : 'text-[#7C4F2C] hover:text-[#4A250A]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {PAYMENT_GATEWAY_PROVIDERS.map((provider) => {
            const selected = draft.gateway.provider === provider.id;
            return (
              <button
                key={provider.id}
                type="button"
                data-testid={`gateway-provider-${provider.id}`}
                aria-pressed={selected}
                onClick={() =>
                  updateGateway(
                    'provider',
                    provider.id as PaymentGatewayProvider
                  )
                }
                className={`p-3.5 rounded-xl border text-left transition-colors flex flex-col justify-between gap-2 cursor-pointer ${
                  selected
                    ? 'border-[#B81D18] bg-[#FFF8EA]'
                    : 'border-[#E7DAC1] bg-white hover:bg-[#FDFBF5]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-[#4A250A]">
                      {provider.name}
                    </span>
                    {selected && (
                      <CheckCircle2 className="w-4 h-4 text-[#B81D18] shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-[#7C4F2C] mt-1 leading-relaxed">
                    {provider.tagline}
                  </p>
                </div>
                <p className="text-[11px] font-medium text-[#8B6240] pt-1 border-t border-[#F0E6D2]">
                  {provider.supportedMethods}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Two-Column Configuration Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Checkout Methods, UPI & COD Caps */}
        <section className="lg:col-span-7 bg-white border border-[#E7DAC1] rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#EFE3CC] flex items-center gap-2">
            <Sliders className="w-4 h-4 text-[#B81D18]" />
            <div>
              <h2 className="font-display font-bold text-base text-[#4A250A]">
                Checkout Methods & COD Rules
              </h2>
              <p className="text-xs text-[#7C4F2C]">
                Changes sync immediately with the storefront cart checkout.
              </p>
            </div>
          </div>

          <div className="p-5 space-y-5">
            {/* Accepted Methods Checkboxes */}
            <fieldset className="space-y-2.5">
              <legend className="text-xs font-semibold text-[#4A250A] mb-1">
                Enabled Payment Methods
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <label className="flex items-center gap-2.5 p-3 rounded-lg border border-[#EFE3CC] bg-[#FDFBF5] text-sm text-[#4A250A] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.enableUpi}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        enableUpi: e.target.checked,
                      }))
                    }
                    className="accent-[#B81D18] w-4 h-4"
                  />
                  <span>UPI (GPay, PhonePe, Paytm)</span>
                </label>

                <label className="flex items-center gap-2.5 p-3 rounded-lg border border-[#EFE3CC] bg-[#FDFBF5] text-sm text-[#4A250A] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.gateway.enableCards}
                    onChange={(e) =>
                      updateGateway('enableCards', e.target.checked)
                    }
                    className="accent-[#B81D18] w-4 h-4"
                  />
                  <span>Credit & Debit Cards</span>
                </label>

                <label className="flex items-center gap-2.5 p-3 rounded-lg border border-[#EFE3CC] bg-[#FDFBF5] text-sm text-[#4A250A] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.gateway.enableNetbanking}
                    onChange={(e) =>
                      updateGateway('enableNetbanking', e.target.checked)
                    }
                    className="accent-[#B81D18] w-4 h-4"
                  />
                  <span>NetBanking</span>
                </label>

                <label className="flex items-center gap-2.5 p-3 rounded-lg border border-[#EFE3CC] bg-[#FDFBF5] text-sm text-[#4A250A] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.enableCod}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        enableCod: e.target.checked,
                      }))
                    }
                    className="accent-[#B81D18] w-4 h-4"
                  />
                  <span>Cash on Delivery (COD)</span>
                </label>

                <label className="flex items-center gap-2.5 p-3 rounded-lg border border-[#EFE3CC] bg-[#FDFBF5] text-sm text-[#4A250A] sm:col-span-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.enableBankTransfer}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        enableBankTransfer: e.target.checked,
                      }))
                    }
                    className="accent-[#B81D18] w-4 h-4"
                  />
                  <span>Direct Bank Transfer (IMPS / NEFT for bulk orders)</span>
                </label>
              </div>
            </fieldset>

            {/* UPI ID & Merchant Display Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#EFE3CC]">
              <div>
                <label
                  htmlFor="gw-upi-id"
                  className="block text-xs font-semibold text-[#4A250A] mb-1"
                >
                  Kitchen UPI ID (VPA)
                </label>
                <input
                  id="gw-upi-id"
                  type="text"
                  value={draft.upiId}
                  onChange={(e) => {
                    setDraft((prev) => ({ ...prev, upiId: e.target.value }));
                    if (error) setError(null);
                  }}
                  placeholder="druvikaskitchen@upi"
                  className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-white border border-[#DECBA8] text-sm text-[#4A250A]"
                />
              </div>

              <div>
                <label
                  htmlFor="gw-merchant-name"
                  className="block text-xs font-semibold text-[#4A250A] mb-1"
                >
                  Checkout Merchant Display Name
                </label>
                <input
                  id="gw-merchant-name"
                  type="text"
                  value={draft.gateway.merchantDisplayName}
                  onChange={(e) =>
                    updateGateway('merchantDisplayName', e.target.value)
                  }
                  placeholder="Druvika's Kitchen"
                  className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-white border border-[#DECBA8] text-sm text-[#4A250A]"
                />
              </div>
            </div>

            {/* COD Limits & Settlement Rules */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#EFE3CC]">
              <div>
                <label
                  htmlFor="gw-cod-max"
                  className="block text-xs font-semibold text-[#4A250A] mb-1"
                >
                  Max COD Limit (₹)
                </label>
                <input
                  id="gw-cod-max"
                  type="number"
                  min={0}
                  value={draft.gateway.codMaxOrderAmount}
                  onChange={(e) =>
                    updateGateway(
                      'codMaxOrderAmount',
                      Number(e.target.value) || 0
                    )
                  }
                  className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-white border border-[#DECBA8] text-sm text-[#4A250A] tabular-nums"
                />
                <p className="text-[11px] text-[#8B6240] mt-1">
                  Set 0 for no cap
                </p>
              </div>

              <div>
                <label
                  htmlFor="gw-cod-fee"
                  className="block text-xs font-semibold text-[#4A250A] mb-1"
                >
                  COD Handling Fee (₹)
                </label>
                <input
                  id="gw-cod-fee"
                  type="number"
                  min={0}
                  value={draft.gateway.codFee}
                  onChange={(e) =>
                    updateGateway('codFee', Number(e.target.value) || 0)
                  }
                  className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-white border border-[#DECBA8] text-sm text-[#4A250A] tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="gw-refund-days"
                  className="block text-xs font-semibold text-[#4A250A] mb-1"
                >
                  Refund Window (Days)
                </label>
                <input
                  id="gw-refund-days"
                  type="number"
                  min={0}
                  max={30}
                  value={draft.gateway.refundWindowDays}
                  onChange={(e) =>
                    updateGateway(
                      'refundWindowDays',
                      Number(e.target.value) || 0
                    )
                  }
                  className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-white border border-[#DECBA8] text-sm text-[#4A250A] tabular-nums"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Right: Server Credentials Boundary, Webhooks & Settlement */}
        <section className="lg:col-span-5 bg-white border border-[#E7DAC1] rounded-xl overflow-hidden flex flex-col justify-between">
          <div>
            <div className="px-5 py-4 border-b border-[#EFE3CC] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#15803D]" />
              <div>
                <h2 className="font-display font-bold text-base text-[#4A250A]">
                  Credentials & Settlement
                </h2>
                <p className="text-xs text-[#7C4F2C]">
                  Gateway API secrets stay strictly on the server.
                </p>
              </div>
            </div>

            <div className="p-5 space-y-4">
              {/* Server-Side Secret Keys Guidance */}
              <div className="p-4 rounded-xl bg-[#FDFBF5] border border-[#E7DAC1] space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#4A250A]">
                  <KeyRound className="w-4 h-4 text-[#B81D18] shrink-0" />
                  <span>
                    {activeProviderMeta.name} Server Environment Secrets
                  </span>
                </div>
                {activeProviderMeta.serverEnvVars.length === 0 ? (
                  <p className="text-xs text-[#6B4223] leading-relaxed">
                    Direct UPI & Manual mode requires no gateway API keys.
                    Customers pay directly to your Kitchen UPI ID and you verify
                    the UTR in the Transactions tab.
                  </p>
                ) : (
                  <>
                    <p className="text-xs text-[#6B4223] leading-relaxed">
                      For security, private API keys are never entered or saved
                      in the browser. Configure these variables in your server
                      Secrets panel:
                    </p>
                    <ul className="space-y-1.5">
                      {activeProviderMeta.serverEnvVars.map((envVar) => (
                        <li
                          key={envVar}
                          className="px-2.5 py-1.5 rounded-md bg-white border border-[#EFE3CC] font-mono text-[11px] text-[#4A250A] flex items-center justify-between gap-2"
                        >
                          <span className="truncate">{envVar}</span>
                          <span className="text-[10px] font-sans font-semibold text-[#7C4F2C] shrink-0">
                            Server-only
                          </span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>

              {/* Webhook Endpoint */}
              <div>
                <label
                  htmlFor="gw-webhook-url"
                  className="block text-xs font-semibold text-[#4A250A] mb-1"
                >
                  Webhook Callback Endpoint
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="gw-webhook-url"
                    type="text"
                    readOnly
                    value={webhookUrl}
                    className="flex-1 min-h-[38px] px-3 py-1.5 rounded-lg bg-[#FAF6EC] border border-[#E7DAC1] font-mono text-xs text-[#6B4223]"
                  />
                  <button
                    type="button"
                    onClick={handleCopyWebhook}
                    aria-label="Copy webhook URL"
                    className="min-h-[38px] px-3 rounded-lg border border-[#DECBA8] bg-white text-xs font-semibold text-[#4A250A] hover:bg-[#FAF4E8] inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    {copiedWebhook ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#15803D]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Settlement Cycle & Auto-Capture */}
              <div className="pt-2 border-t border-[#EFE3CC] space-y-3">
                <div>
                  <label
                    htmlFor="gw-settlement-cycle"
                    className="block text-xs font-semibold text-[#4A250A] mb-1"
                  >
                    Settlement Cycle
                  </label>
                  <select
                    id="gw-settlement-cycle"
                    value={draft.gateway.settlementCycle}
                    onChange={(e) =>
                      updateGateway(
                        'settlementCycle',
                        e.target.value as SettlementCycle
                      )
                    }
                    className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-white border border-[#DECBA8] text-sm text-[#4A250A]"
                  >
                    <option value="instant">Instant Settlement</option>
                    <option value="T+1">T+1 Business Day</option>
                    <option value="T+2">T+2 Business Days</option>
                  </select>
                </div>

                <label className="flex items-center gap-2.5 text-sm text-[#4A250A] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.gateway.autoCapture}
                    onChange={(e) =>
                      updateGateway('autoCapture', e.target.checked)
                    }
                    className="accent-[#B81D18] w-4 h-4"
                  />
                  <span>Auto-capture authorized online payments</span>
                </label>
              </div>
            </div>
          </div>

          {/* Save Footer */}
          <div className="px-5 py-4 bg-[#FDFBF5] border-t border-[#EFE3CC] space-y-2.5">
            {error && (
              <p role="alert" className="text-xs font-semibold text-[#B81D18]">
                {error}
              </p>
            )}
            <div className="flex items-center justify-between gap-2">
              {saved ? (
                <span
                  data-testid="gateway-saved-badge"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D]"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Gateway settings saved
                </span>
              ) : (
                <span className="text-xs text-[#7C4F2C]">
                  Active: <strong>{activeProviderMeta.name}</strong> (
                  {draft.gateway.mode === 'live' ? 'Live' : 'Test'})
                </span>
              )}
              <button
                type="submit"
                data-testid="save-gateway-settings-btn"
                className="min-h-[40px] px-4 py-2 rounded-lg bg-[#B81D18] text-[#FFF9E6] hover:bg-[#991612] text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save Gateway</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </form>
  );
}
