import {
  ArrowRight,
  CreditCard,
  Inbox,
  Package,
  Plus,
  Settings,
  ShoppingBag,
  Users,
} from 'lucide-react';
import {
  ORDER_STATUS_META,
  PAYMENT_METHOD_LABELS,
  PAYMENT_STATUS_META,
  type AdminInquiry,
  type AdminOrder,
  type AdminOverviewMetrics,
} from '../../utils/adminOpsLogic';
import { formatINR } from '../../utils/storeLogic';

export type AdminSectionKey =
  | 'overview'
  | 'products'
  | 'orders'
  | 'payments'
  | 'users'
  | 'inquiries'
  | 'settings';

interface AdminOverviewSectionProps {
  metrics: AdminOverviewMetrics;
  recentOrders: AdminOrder[];
  recentInquiries: AdminInquiry[];
  onNavigateSection: (section: AdminSectionKey) => void;
  onQuickAddProduct: () => void;
  onQuickLogOrder: () => void;
  onQuickAddUser: () => void;
}

function formatDateShort(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export function AdminOverviewSection({
  metrics,
  recentOrders,
  recentInquiries,
  onNavigateSection,
  onQuickAddProduct,
  onQuickLogOrder,
  onQuickAddUser,
}: AdminOverviewSectionProps) {
  return (
    <div className="space-y-6">
      {/* Primary KPI Strip */}
      <section
        aria-label="Store overview metrics"
        className="bg-white border border-[#E7DAC1] rounded-xl grid grid-cols-2 lg:grid-cols-5 divide-y lg:divide-y-0 divide-x divide-[#EFE3CC]"
      >
        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-[#7C4F2C]">Collected Revenue</p>
          <p
            data-testid="overview-revenue"
            className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#16A34A] tabular-nums"
          >
            {formatINR(metrics.collectedRevenue)}
          </p>
          <p className="text-[11px] text-[#8B6240] mt-1 tabular-nums">
            {formatINR(metrics.pendingPaymentsAmount)} pending
          </p>
        </div>

        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-[#7C4F2C]">Total Orders</p>
          <p
            data-testid="overview-orders"
            className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#4A250A] tabular-nums"
          >
            {metrics.totalOrders}
          </p>
          <p className="text-[11px] text-[#8B6240] mt-1 tabular-nums">
            {metrics.openOrders} open · {metrics.deliveredOrders} delivered
          </p>
        </div>

        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-[#7C4F2C]">Users</p>
          <p
            data-testid="overview-users"
            className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#4A250A] tabular-nums"
          >
            {metrics.totalUsers}
          </p>
          <p className="text-[11px] text-[#8B6240] mt-1 tabular-nums">
            {metrics.activeUsers} active accounts
          </p>
        </div>

        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-[#7C4F2C]">Menu Products</p>
          <p
            data-testid="overview-products"
            className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#4A250A] tabular-nums"
          >
            {metrics.totalProducts}
          </p>
          <p className="text-[11px] text-[#8B6240] mt-1 tabular-nums">
            {metrics.inStockProducts} in stock · {metrics.outOfStockProducts} out
          </p>
        </div>

        <div className="p-4 sm:p-5 col-span-2 lg:col-span-1">
          <p className="text-xs font-medium text-[#7C4F2C]">Inquiries & Club</p>
          <p
            data-testid="overview-inquiries"
            className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#B81D18] tabular-nums"
          >
            {metrics.totalInquiriesCount}
          </p>
          <p className="text-[11px] text-[#8B6240] mt-1 tabular-nums">
            {metrics.newInquiriesCount} new · {metrics.activePromosCount} active
            promos
          </p>
        </div>
      </section>

      {/* Quick Operations Bar */}
      <section
        aria-label="Quick actions"
        className="bg-white border border-[#E7DAC1] rounded-xl p-4 sm:p-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="font-display font-bold text-base text-[#4A250A]">
              Kitchen Operations
            </h2>
            <p className="text-xs text-[#7C4F2C] mt-0.5">
              Storefront checkouts, bulk gifting requests, and Spice Club
              signups appear here automatically.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={onQuickLogOrder}
            className="p-3.5 rounded-xl border border-[#E7DAC1] bg-[#FDFBF5] hover:border-[#B81D18] hover:bg-[#FFF9E6] text-left transition-colors cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-[#FDECEC] text-[#B81D18] flex items-center justify-center mb-2.5">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <p className="text-sm font-semibold text-[#4A250A]">Log Order</p>
            <p className="text-xs text-[#7C4F2C] mt-0.5">
              WhatsApp or phone order
            </p>
          </button>

          <button
            type="button"
            onClick={onQuickAddUser}
            className="p-3.5 rounded-xl border border-[#E7DAC1] bg-[#FDFBF5] hover:border-[#B81D18] hover:bg-[#FFF9E6] text-left transition-colors cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-[#EEF2FF] text-[#3730A3] flex items-center justify-center mb-2.5">
              <Users className="w-4 h-4" />
            </div>
            <p className="text-sm font-semibold text-[#4A250A]">Add User</p>
            <p className="text-xs text-[#7C4F2C] mt-0.5">
              Customer, staff, or admin
            </p>
          </button>

          <button
            type="button"
            onClick={onQuickAddProduct}
            className="p-3.5 rounded-xl border border-[#E7DAC1] bg-[#FDFBF5] hover:border-[#B81D18] hover:bg-[#FFF9E6] text-left transition-colors cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-[#EAF7EE] text-[#15803D] flex items-center justify-center mb-2.5">
              <Package className="w-4 h-4" />
            </div>
            <p className="text-sm font-semibold text-[#4A250A]">Add Product</p>
            <p className="text-xs text-[#7C4F2C] mt-0.5">
              New pickle, podi, or snack
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('settings')}
            className="p-3.5 rounded-xl border border-[#E7DAC1] bg-[#FDFBF5] hover:border-[#B81D18] hover:bg-[#FFF9E6] text-left transition-colors cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-[#FEF3E2] text-[#B45309] flex items-center justify-center mb-2.5">
              <Settings className="w-4 h-4" />
            </div>
            <p className="text-sm font-semibold text-[#4A250A]">
              Promos & Payments
            </p>
            <p className="text-xs text-[#7C4F2C] mt-0.5">
              UPI, COD, shipping rules
            </p>
          </button>
        </div>
      </section>

      {/* Two-column Live Feeds */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Orders */}
        <section className="lg:col-span-7 bg-white border border-[#E7DAC1] rounded-xl overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-[#EFE3CC] flex items-center justify-between gap-2">
            <h2 className="font-display font-bold text-base text-[#4A250A]">
              Recent Orders
            </h2>
            <button
              type="button"
              onClick={() => onNavigateSection('orders')}
              className="text-xs font-semibold text-[#B81D18] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <span>View all</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {recentOrders.length === 0 ? (
            <div className="py-12 px-6 text-center flex-1 flex flex-col items-center justify-center">
              <ShoppingBag className="w-9 h-9 text-[#C4A87E] mb-3" />
              <p className="font-display font-bold text-base text-[#4A250A]">
                No orders yet
              </p>
              <p className="text-xs text-[#7C4F2C] mt-1 max-w-xs">
                Orders placed on the storefront or logged manually from WhatsApp
                will appear here with live payment status.
              </p>
              <button
                type="button"
                onClick={onQuickLogOrder}
                className="mt-4 min-h-[38px] px-4 py-1.5 rounded-lg bg-[#B81D18] text-[#FFF9E6] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#991612] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Log First Order</span>
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#F0E6D2]">
              {recentOrders.slice(0, 6).map((order) => {
                const orderBadge = ORDER_STATUS_META[order.orderStatus];
                const payBadge = PAYMENT_STATUS_META[order.paymentStatus];
                return (
                  <li
                    key={order.id}
                    className="px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-[#FFFBF0]"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-[#4A250A] tabular-nums">
                          {order.id}
                        </span>
                        <span className="text-xs text-[#7C4F2C] truncate">
                          {order.customerName}
                        </span>
                      </div>
                      <p className="text-xs text-[#8B6240] mt-0.5 tabular-nums">
                        {order.items.reduce((s, i) => s + i.quantity, 0)} items ·{' '}
                        {PAYMENT_METHOD_LABELS[order.paymentMethod]} ·{' '}
                        {formatDateShort(order.createdAt)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${orderBadge.bg} ${orderBadge.text}`}
                      >
                        {orderBadge.label}
                      </span>
                      <span
                        className={`hidden sm:inline-block px-2 py-0.5 rounded-md text-[11px] font-semibold ${payBadge.bg} ${payBadge.text}`}
                      >
                        {payBadge.label}
                      </span>
                      <span className="font-bold text-sm text-[#4A250A] tabular-nums min-w-[64px] text-right">
                        {formatINR(order.total)}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Recent Inquiries & Payments Shortcut */}
        <section className="lg:col-span-5 bg-white border border-[#E7DAC1] rounded-xl overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-[#EFE3CC] flex items-center justify-between gap-2">
            <h2 className="font-display font-bold text-base text-[#4A250A]">
              Inquiries & Spice Club
            </h2>
            <button
              type="button"
              onClick={() => onNavigateSection('inquiries')}
              className="text-xs font-semibold text-[#B81D18] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Manage</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {recentInquiries.length === 0 ? (
            <div className="py-12 px-6 text-center flex-1 flex flex-col items-center justify-center">
              <Inbox className="w-9 h-9 text-[#C4A87E] mb-3" />
              <p className="font-display font-bold text-base text-[#4A250A]">
                No inquiries yet
              </p>
              <p className="text-xs text-[#7C4F2C] mt-1 max-w-xs">
                Bulk gifting requests and Spice Club newsletter signups from the
                storefront will show up here.
              </p>
              <button
                type="button"
                onClick={() => onNavigateSection('payments')}
                className="mt-4 min-h-[38px] px-4 py-1.5 rounded-lg border border-[#DECBA8] text-[#4A250A] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#FAF4E8] cursor-pointer"
              >
                <CreditCard className="w-3.5 h-3.5" />
                <span>Open Payments Ledger</span>
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#F0E6D2]">
              {recentInquiries.slice(0, 6).map((inq) => (
                <li key={inq.id} className="px-5 py-3.5 hover:bg-[#FFFBF0]">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-sm text-[#4A250A] truncate">
                      {inq.name}
                    </p>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[#FAF1DC] text-[#7C4F2C] capitalize">
                      {inq.type.replace('-', ' ')}
                    </span>
                  </div>
                  <p className="text-xs text-[#7C4F2C] truncate mt-0.5">
                    {inq.contact} · {inq.details}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
