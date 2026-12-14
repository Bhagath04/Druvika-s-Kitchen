import { useMemo, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  CreditCard,
  Download,
  RotateCcw,
  Search,
  Settings,
  X,
} from 'lucide-react';
import {
  PAYMENT_GATEWAY_PROVIDERS,
  PAYMENT_METHOD_LABELS,
  PAYMENT_STATUS_META,
  filterAdminPayments,
  type PaymentMethod,
  type PaymentRecord,
  type PaymentStatus,
  type StoreSettings,
} from '../../utils/adminOpsLogic';
import { formatINR } from '../../utils/storeLogic';
import { AdminPaymentGatewayPanel } from './AdminPaymentGatewayPanel';

interface AdminPaymentsSectionProps {
  payments: PaymentRecord[];
  settings: StoreSettings;
  onSaveSettings: (next: StoreSettings) => void;
  onUpdatePayment: (
    paymentId: string,
    updates: { status: PaymentStatus; referenceId?: string; notes?: string }
  ) => void;
  onExportPayments: () => void;
  onNavigateOrders: () => void;
}

type PaymentsTab = 'transactions' | 'gateway';

export function AdminPaymentsSection({
  payments,
  settings,
  onSaveSettings,
  onUpdatePayment,
  onExportPayments,
  onNavigateOrders,
}: AdminPaymentsSectionProps) {
  const [activeTab, setActiveTab] = useState<PaymentsTab>('transactions');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<PaymentStatus | 'all'>('all');
  const [methodFilter, setMethodFilter] = useState<PaymentMethod | 'all'>('all');

  const [settleTarget, setSettleTarget] = useState<PaymentRecord | null>(null);
  const [refInput, setRefInput] = useState('');
  const [notesInput, setNotesInput] = useState('');

  const activeProviderName =
    PAYMENT_GATEWAY_PROVIDERS.find((p) => p.id === settings.gateway.provider)
      ?.name ?? 'Razorpay';

  const filteredPayments = useMemo(
    () =>
      filterAdminPayments(payments, {
        searchQuery,
        statusFilter,
        methodFilter,
      }),
    [payments, searchQuery, statusFilter, methodFilter]
  );

  const collectedTotal = payments
    .filter((p) => p.status === 'paid')
    .reduce((sum, p) => sum + p.amount, 0);
  const pendingTotal = payments
    .filter((p) => p.status === 'pending')
    .reduce((sum, p) => sum + p.amount, 0);
  const refundedTotal = payments
    .filter((p) => p.status === 'refunded')
    .reduce((sum, p) => sum + p.amount, 0);

  const openMarkPaidModal = (payment: PaymentRecord) => {
    setSettleTarget(payment);
    setRefInput(payment.referenceId);
    setNotesInput(payment.notes);
  };

  const handleConfirmMarkPaid = (e: FormEvent) => {
    e.preventDefault();
    if (!settleTarget) return;
    onUpdatePayment(settleTarget.id, {
      status: 'paid',
      referenceId: refInput,
      notes: notesInput || 'Verified and marked paid in admin.',
    });
    setSettleTarget(null);
  };

  return (
    <div className="space-y-6">
      {/* Payments Page Sub-Navigation & Active Gateway Indicator */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Payments workspace views"
          className="inline-flex items-center p-1 rounded-lg bg-[#EFE6D2] self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'transactions'}
            data-testid="payments-tab-transactions"
            onClick={() => setActiveTab('transactions')}
            className={`min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'transactions'
                ? 'bg-white text-[#4A250A] shadow-xs'
                : 'text-[#7C4F2C] hover:text-[#4A250A]'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>Transactions</span>
            <span className="tabular-nums text-[11px] opacity-80">
              ({payments.length})
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'gateway'}
            data-testid="payments-tab-gateway"
            onClick={() => setActiveTab('gateway')}
            className={`min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'gateway'
                ? 'bg-white text-[#4A250A] shadow-xs'
                : 'text-[#7C4F2C] hover:text-[#4A250A]'
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Gateway Settings</span>
          </button>
        </div>

        <div className="inline-flex items-center gap-2 text-xs text-[#6B4223] bg-white border border-[#E7DAC1] px-3 py-1.5 rounded-lg self-start sm:self-auto">
          <span
            className={`w-2 h-2 rounded-full ${
              settings.gateway.mode === 'live'
                ? 'bg-[#16A34A]'
                : 'bg-[#D97706]'
            }`}
          />
          <span data-testid="payments-active-gateway-badge">
            Gateway: <strong className="text-[#4A250A]">{activeProviderName}</strong> ·{' '}
            {settings.gateway.mode === 'live' ? 'Live' : 'Test Mode'}
          </span>
        </div>
      </div>

      {/* Financial Summary Strip */}
      <section
        aria-label="Payments summary"
        className="bg-white border border-[#E7DAC1] rounded-xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-[#EFE3CC]"
      >
        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-[#7C4F2C]">Collected</p>
          <p
            data-testid="payments-stat-collected"
            className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#16A34A] tabular-nums"
          >
            {formatINR(collectedTotal)}
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-[#7C4F2C]">
            Pending (COD / UPI)
          </p>
          <p
            data-testid="payments-stat-pending"
            className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#D97706] tabular-nums"
          >
            {formatINR(pendingTotal)}
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-[#7C4F2C]">Refunded</p>
          <p className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#6B7280] tabular-nums">
            {formatINR(refundedTotal)}
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-[#7C4F2C]">Transactions</p>
          <p
            data-testid="payments-stat-count"
            className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#4A250A] tabular-nums"
          >
            {payments.length}
          </p>
        </div>
      </section>

      {activeTab === 'gateway' ? (
        <AdminPaymentGatewayPanel
          settings={settings}
          onSaveSettings={onSaveSettings}
        />
      ) : (
        <>

      {/* Toolbar */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#8B6240] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <label htmlFor="admin-payments-search" className="sr-only">
              Search payments by order ID, customer, or UTR reference
            </label>
            <input
              id="admin-payments-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search order ID, customer, UTR reference..."
              className="w-full min-h-[42px] pl-10 pr-4 py-2 rounded-lg bg-white border border-[#DECBA8] text-sm text-[#4A250A] placeholder:text-[#9A7452] focus:outline-2 focus:outline-[#B81D18]"
            />
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="payments-method-filter" className="sr-only">
              Filter by payment method
            </label>
            <select
              id="payments-method-filter"
              value={methodFilter}
              onChange={(e) =>
                setMethodFilter(e.target.value as PaymentMethod | 'all')
              }
              className="min-h-[40px] px-3 py-1.5 rounded-lg bg-white border border-[#DECBA8] text-xs font-semibold text-[#4A250A] cursor-pointer"
            >
              <option value="all">All Methods</option>
              <option value="upi">UPI</option>
              <option value="cod">Cash on Delivery</option>
              <option value="bank-transfer">Bank Transfer</option>
            </select>

            <label htmlFor="payments-status-filter" className="sr-only">
              Filter by payment status
            </label>
            <select
              id="payments-status-filter"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as PaymentStatus | 'all')
              }
              className="min-h-[40px] px-3 py-1.5 rounded-lg bg-white border border-[#DECBA8] text-xs font-semibold text-[#4A250A] cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
              <option value="refunded">Refunded</option>
            </select>
          </div>
        </div>

        <button
          type="button"
          onClick={onExportPayments}
          disabled={payments.length === 0}
          className="min-h-[40px] px-3.5 py-2 rounded-lg border border-[#DECBA8] bg-white text-xs font-semibold text-[#4A250A] hover:bg-[#FAF4E8] disabled:opacity-45 disabled:cursor-not-allowed inline-flex items-center gap-1.5 self-start md:self-auto cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export JSON</span>
        </button>
      </section>

      {/* Payments Ledger or Blank State */}
      <section className="bg-white border border-[#E7DAC1] rounded-xl overflow-hidden">
        {payments.length === 0 ? (
          <div
            data-testid="payments-empty-state"
            className="py-16 px-6 text-center"
          >
            <CreditCard className="w-10 h-10 text-[#C4A87E] mx-auto mb-3" />
            <h2 className="font-display font-bold text-lg text-[#4A250A]">
              No payments recorded yet
            </h2>
            <p className="text-sm text-[#7C4F2C] mt-1 max-w-md mx-auto">
              Every storefront checkout and manual WhatsApp order automatically
              creates a linked UPI, COD, or Bank Transfer ledger entry here for
              settlement tracking.
            </p>
            <div className="mt-5 flex items-center justify-center gap-2.5 flex-wrap">
              <button
                type="button"
                onClick={() => setActiveTab('gateway')}
                className="min-h-[40px] px-4 py-2 rounded-lg bg-[#B81D18] text-[#FFF9E6] hover:bg-[#991612] text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Settings className="w-4 h-4" />
                <span>Configure Payment Gateway</span>
              </button>
              <button
                type="button"
                onClick={onNavigateOrders}
                className="min-h-[40px] px-4 py-2 rounded-lg border border-[#DECBA8] text-sm font-semibold text-[#4A250A] hover:bg-[#FAF4E8] cursor-pointer"
              >
                Go to Orders
              </button>
            </div>
          </div>
        ) : filteredPayments.length === 0 ? (
          <div className="py-14 px-6 text-center">
            <p className="font-display font-bold text-base text-[#4A250A]">
              No payments match your filters
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setStatusFilter('all');
                setMethodFilter('all');
              }}
              className="mt-3 min-h-[38px] px-4 py-1.5 rounded-lg border border-[#DECBA8] text-xs font-semibold text-[#4A250A] cursor-pointer"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table
              data-testid="admin-payments-table"
              className="w-full text-left border-collapse"
            >
              <thead>
                <tr className="border-b border-[#E7DAC1] bg-[#FDFBF5] text-xs font-semibold text-[#7C4F2C]">
                  <th className="py-3 pl-5 pr-3">Order & Ref</th>
                  <th className="py-3 px-3">Customer</th>
                  <th className="py-3 px-3">Method</th>
                  <th className="py-3 px-3 text-right">Amount</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 pl-3 pr-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0E6D2] text-sm">
                {filteredPayments.map((pay) => {
                  const badge = PAYMENT_STATUS_META[pay.status];
                  return (
                    <tr
                      key={pay.id}
                      data-testid={`admin-payment-row-${pay.id}`}
                      className="hover:bg-[#FFFBF0] transition-colors"
                    >
                      <td className="py-3 pl-5 pr-3 whitespace-nowrap">
                        <p className="font-semibold text-[#4A250A] tabular-nums">
                          {pay.orderId}
                        </p>
                        <p className="text-xs text-[#8B6240] tabular-nums">
                          {pay.referenceId || 'No UTR/ref yet'}
                        </p>
                      </td>
                      <td className="py-3 px-3">
                        <p className="font-semibold text-[#4A250A]">
                          {pay.customerName}
                        </p>
                        <p className="text-xs text-[#7C4F2C] tabular-nums">
                          {pay.customerPhone}
                        </p>
                      </td>
                      <td className="py-3 px-3 text-xs font-medium text-[#6B4223] whitespace-nowrap">
                        {PAYMENT_METHOD_LABELS[pay.method]}
                      </td>
                      <td className="py-3 px-3 text-right font-bold text-[#4A250A] tabular-nums whitespace-nowrap">
                        {formatINR(pay.amount)}
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-md text-xs font-semibold ${badge.bg} ${badge.text}`}
                        >
                          {badge.label}
                        </span>
                      </td>
                      <td className="py-3 pl-3 pr-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          {pay.status !== 'paid' && (
                            <button
                              type="button"
                              onClick={() => openMarkPaidModal(pay)}
                              data-testid={`mark-paid-${pay.orderId}`}
                              className="min-h-[32px] px-2.5 py-1 rounded-md bg-[#EAF7EE] text-[#15803D] hover:bg-[#DCF1E2] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Mark Paid</span>
                            </button>
                          )}
                          {pay.status === 'paid' && (
                            <button
                              type="button"
                              onClick={() =>
                                onUpdatePayment(pay.id, {
                                  status: 'refunded',
                                  notes: 'Marked refunded in admin ledger.',
                                })
                              }
                              className="min-h-[32px] px-2.5 py-1 rounded-md border border-[#DECBA8] text-[#6B4223] hover:bg-[#FAF4E8] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Refund</span>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Verify / Mark Paid Modal */}
      {settleTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Verify payment for ${settleTarget.orderId}`}
        >
          <div
            onClick={() => setSettleTarget(null)}
            aria-hidden="true"
            className="fixed inset-0 bg-[#2C1606]/45 backdrop-blur-[2px]"
          />
          <div className="relative z-10 w-full max-w-md bg-white border border-[#E7DAC1] rounded-2xl p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-display font-bold text-xl text-[#4A250A]">
                  Mark Payment as Paid
                </h2>
                <p className="text-xs text-[#7C4F2C] mt-0.5 tabular-nums">
                  {settleTarget.orderId} · {formatINR(settleTarget.amount)} (
                  {PAYMENT_METHOD_LABELS[settleTarget.method]})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSettleTarget(null)}
                aria-label="Close verify payment modal"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#4A250A] hover:bg-[#FAF4E8] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleConfirmMarkPaid} className="mt-4 space-y-4">
              <div>
                <label
                  htmlFor="payment-utr-input"
                  className="block text-xs font-semibold text-[#4A250A] mb-1"
                >
                  UTR / Cash Receipt Reference
                </label>
                <input
                  id="payment-utr-input"
                  type="text"
                  value={refInput}
                  onChange={(e) => setRefInput(e.target.value)}
                  placeholder="e.g. UPI429018472 or CASH-DELIVERY"
                  className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-white border border-[#DECBA8] text-sm text-[#4A250A]"
                />
              </div>

              <div>
                <label
                  htmlFor="payment-notes-input"
                  className="block text-xs font-semibold text-[#4A250A] mb-1"
                >
                  Note
                </label>
                <input
                  id="payment-notes-input"
                  type="text"
                  value={notesInput}
                  onChange={(e) => setNotesInput(e.target.value)}
                  placeholder="Optional verification note"
                  className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-white border border-[#DECBA8] text-sm text-[#4A250A]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSettleTarget(null)}
                  className="min-h-[40px] px-4 py-2 rounded-lg border border-[#DECBA8] text-sm font-semibold text-[#4A250A] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  data-testid="confirm-mark-paid"
                  className="min-h-[40px] px-4 py-2 rounded-lg bg-[#15803D] text-white hover:bg-[#166534] text-sm font-semibold cursor-pointer"
                >
                  Confirm Paid
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
        </>
      )}
    </div>
  );
}
