import { useMemo, useState, type FormEvent } from 'react';
import {
  Download,
  Eye,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import type { Product, WeightOption } from '../../data/catalog';
import {
  ORDER_STATUS_META,
  PAYMENT_METHOD_LABELS,
  PAYMENT_STATUS_META,
  buildManualOrderLine,
  filterAdminOrders,
  type AdminOrder,
  type OrderLineItem,
  type OrderSource,
  type OrderStatus,
  type PaymentMethod,
  type PaymentStatus,
  type RecordOrderInput,
  type StoreSettings,
} from '../../utils/adminOpsLogic';
import { formatINR } from '../../utils/storeLogic';

interface AdminOrdersSectionProps {
  orders: AdminOrder[];
  products: Product[];
  settings: StoreSettings;
  openCreateSignal: number;
  onCreateManualOrder: (input: RecordOrderInput) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onDeleteOrder: (orderId: string) => void;
  onExportOrders: () => void;
}

const ALL_STATUSES: OrderStatus[] = [
  'pending',
  'preparing',
  'packed',
  'out-for-delivery',
  'delivered',
  'cancelled',
];

export function AdminOrdersSection({
  orders,
  products,
  settings,
  openCreateSignal,
  onCreateManualOrder,
  onUpdateOrderStatus,
  onDeleteOrder,
  onExportOrders,
}: AdminOrdersSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all');
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminOrder | null>(null);

  // Manual order drawer state
  const [createOpen, setCreateOpen] = useState(false);
  const [lastSignal, setLastSignal] = useState(openCreateSignal);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerPincode, setCustomerPincode] = useState('');
  const [source, setSource] = useState<OrderSource>('whatsapp');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>('pending');
  const [paymentReference, setPaymentReference] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [selectedProductId, setSelectedProductId] = useState(
    products[0]?.id ?? ''
  );
  const [selectedWeight, setSelectedWeight] = useState<WeightOption>('250g');
  const [selectedQty, setSelectedQty] = useState(1);
  const [lineItems, setLineItems] = useState<OrderLineItem[]>([]);
  const [formError, setFormError] = useState<string | null>(null);

  const resetManualForm = () => {
    setCustomerName('');
    setCustomerPhone('');
    setCustomerAddress('');
    setCustomerPincode('');
    setSource('whatsapp');
    setPaymentMethod('upi');
    setPaymentStatus('pending');
    setPaymentReference('');
    setOrderNotes('');
    setLineItems([]);
    setSelectedProductId(products[0]?.id ?? '');
    setSelectedWeight('250g');
    setSelectedQty(1);
    setFormError(null);
  };

  if (openCreateSignal !== lastSignal) {
    setLastSignal(openCreateSignal);
    resetManualForm();
    setCreateOpen(true);
  }

  const filteredOrders = useMemo(
    () => filterAdminOrders(orders, { searchQuery, statusFilter }),
    [orders, searchQuery, statusFilter]
  );

  const openCount = orders.filter(
    (o) => o.orderStatus !== 'delivered' && o.orderStatus !== 'cancelled'
  ).length;
  const deliveredCount = orders.filter(
    (o) => o.orderStatus === 'delivered'
  ).length;
  const totalOrderValue = orders
    .filter((o) => o.orderStatus !== 'cancelled')
    .reduce((sum, o) => sum + o.total, 0);

  const handleAddLineItem = () => {
    const product = products.find((p) => p.id === selectedProductId);
    if (!product) return;
    const nextLine = buildManualOrderLine(product, selectedWeight, selectedQty);
    setLineItems((prev) => {
      const idx = prev.findIndex(
        (i) => i.productId === nextLine.productId && i.weight === nextLine.weight
      );
      if (idx >= 0) {
        return prev.map((item, i) =>
          i === idx
            ? { ...item, quantity: item.quantity + nextLine.quantity }
            : item
        );
      }
      return [...prev, nextLine];
    });
    setFormError(null);
  };

  const manualSubtotal = lineItems.reduce(
    (sum, i) => sum + i.unitPrice * i.quantity,
    0
  );
  const manualShipping =
    manualSubtotal === 0
      ? 0
      : manualSubtotal >= settings.freeShippingThreshold
        ? 0
        : settings.standardShippingFee;
  const manualTotal = manualSubtotal + manualShipping;

  const handleSubmitManualOrder = (e: FormEvent) => {
    e.preventDefault();
    if (customerName.trim().length < 2) {
      setFormError('Enter the customer full name.');
      return;
    }
    if (customerPhone.replace(/\D/g, '').length < 10) {
      setFormError('Enter a valid 10-digit customer mobile number.');
      return;
    }
    if (lineItems.length === 0) {
      setFormError('Add at least one product item to this order.');
      return;
    }

    onCreateManualOrder({
      customerName,
      customerPhone,
      customerAddress: customerAddress || 'Manual Kitchen Pickup / Local Delivery',
      customerPincode,
      items: lineItems,
      subtotal: manualSubtotal,
      discountAmount: 0,
      promoCode: null,
      shippingCost: manualShipping,
      total: manualTotal,
      paymentMethod,
      paymentStatus,
      paymentReference,
      source,
      notes: orderNotes,
    });
    setCreateOpen(false);
    resetManualForm();
  };

  const activeOrderDetail = selectedOrder
    ? orders.find((o) => o.id === selectedOrder.id) ?? null
    : null;

  return (
    <div className="space-y-6">
      {/* Summary Strip */}
      <section
        aria-label="Orders summary"
        className="bg-white border border-[#E7DAC1] rounded-xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-[#EFE3CC]"
      >
        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-[#7C4F2C]">Total Orders</p>
          <p
            data-testid="orders-stat-total"
            className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#4A250A] tabular-nums"
          >
            {orders.length}
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-[#7C4F2C]">Open / Preparing</p>
          <p className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#D97706] tabular-nums">
            {openCount}
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-[#7C4F2C]">Delivered</p>
          <p className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#16A34A] tabular-nums">
            {deliveredCount}
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-[#7C4F2C]">Gross Order Value</p>
          <p className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#B81D18] tabular-nums">
            {formatINR(totalOrderValue)}
          </p>
        </div>
      </section>

      {/* Toolbar */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#8B6240] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <label htmlFor="admin-orders-search" className="sr-only">
              Search orders by ID, customer, phone, or item
            </label>
            <input
              id="admin-orders-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search order ID, customer, phone, product..."
              className="w-full min-h-[42px] pl-10 pr-4 py-2 rounded-lg bg-white border border-[#DECBA8] text-sm text-[#4A250A] placeholder:text-[#9A7452] focus:outline-2 focus:outline-[#B81D18]"
            />
          </div>

          <label htmlFor="orders-status-filter" className="sr-only">
            Filter orders by status
          </label>
          <select
            id="orders-status-filter"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as OrderStatus | 'all')
            }
            className="min-h-[40px] px-3 py-1.5 rounded-lg bg-white border border-[#DECBA8] text-xs font-semibold text-[#4A250A] self-start sm:self-auto cursor-pointer"
          >
            <option value="all">All Order Statuses</option>
            {ALL_STATUSES.map((st) => (
              <option key={st} value={st}>
                {ORDER_STATUS_META[st].label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={onExportOrders}
          disabled={orders.length === 0}
          className="min-h-[40px] px-3.5 py-2 rounded-lg border border-[#DECBA8] bg-white text-xs font-semibold text-[#4A250A] hover:bg-[#FAF4E8] disabled:opacity-45 disabled:cursor-not-allowed inline-flex items-center gap-1.5 self-start md:self-auto cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export JSON</span>
        </button>
      </section>

      {/* Orders Table or Blank State */}
      <section className="bg-white border border-[#E7DAC1] rounded-xl overflow-hidden">
        {orders.length === 0 ? (
          <div
            data-testid="orders-empty-state"
            className="py-16 px-6 text-center"
          >
            <ShoppingBag className="w-10 h-10 text-[#C4A87E] mx-auto mb-3" />
            <h2 className="font-display font-bold text-lg text-[#4A250A]">
              No orders yet
            </h2>
            <p className="text-sm text-[#7C4F2C] mt-1 max-w-md mx-auto">
              Storefront checkouts are recorded here automatically. You can also
              log WhatsApp or phone orders received on{' '}
              <span className="font-semibold tabular-nums">
                {settings.orderDeskPhone}
              </span>
              .
            </p>
            <div className="mt-5">
              <button
                type="button"
                onClick={() => {
                  resetManualForm();
                  setCreateOpen(true);
                }}
                data-testid="empty-log-order-btn"
                className="min-h-[40px] px-4 py-2 rounded-lg bg-[#B81D18] text-[#FFF9E6] text-sm font-semibold hover:bg-[#991612] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Log Manual Order</span>
              </button>
            </div>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="py-14 px-6 text-center">
            <p className="font-display font-bold text-base text-[#4A250A]">
              No orders match your filter
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setStatusFilter('all');
              }}
              className="mt-3 min-h-[38px] px-4 py-1.5 rounded-lg border border-[#DECBA8] text-xs font-semibold text-[#4A250A] hover:bg-[#FAF4E8] cursor-pointer"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <>
            <div className="hidden md:block overflow-x-auto">
              <table
                data-testid="admin-orders-table"
                className="w-full text-left border-collapse"
              >
                <thead>
                  <tr className="border-b border-[#E7DAC1] bg-[#FDFBF5] text-xs font-semibold text-[#7C4F2C]">
                    <th className="py-3 pl-5 pr-3">Order</th>
                    <th className="py-3 px-3">Customer</th>
                    <th className="py-3 px-3">Items</th>
                    <th className="py-3 px-3 text-right">Total</th>
                    <th className="py-3 px-3">Payment</th>
                    <th className="py-3 px-3">Fulfillment</th>
                    <th className="py-3 pl-3 pr-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0E6D2] text-sm">
                  {filteredOrders.map((order) => {
                    const payBadge = PAYMENT_STATUS_META[order.paymentStatus];
                    const itemQty = order.items.reduce(
                      (s, i) => s + i.quantity,
                      0
                    );
                    return (
                      <tr
                        key={order.id}
                        data-testid={`admin-order-row-${order.id}`}
                        className="hover:bg-[#FFFBF0] transition-colors"
                      >
                        <td className="py-3 pl-5 pr-3 whitespace-nowrap">
                          <p className="font-semibold text-[#4A250A] tabular-nums">
                            {order.id}
                          </p>
                          <p className="text-xs text-[#8B6240] capitalize">
                            {order.source}
                          </p>
                        </td>
                        <td className="py-3 px-3">
                          <p className="font-semibold text-[#4A250A]">
                            {order.customerName}
                          </p>
                          <p className="text-xs text-[#7C4F2C] tabular-nums">
                            {order.customerPhone}
                          </p>
                        </td>
                        <td className="py-3 px-3 text-xs text-[#6B4223]">
                          <p className="font-medium tabular-nums">
                            {itemQty} {itemQty === 1 ? 'pack' : 'packs'}
                          </p>
                          <p className="text-[#8B6240] truncate max-w-[210px]">
                            {order.items.map((i) => i.name).join(', ')}
                          </p>
                        </td>
                        <td className="py-3 px-3 text-right font-bold text-[#4A250A] tabular-nums whitespace-nowrap">
                          {formatINR(order.total)}
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">
                          <span
                            className={`inline-block px-2 py-0.5 rounded-md text-xs font-semibold ${payBadge.bg} ${payBadge.text}`}
                          >
                            {payBadge.label}
                          </span>
                          <p className="text-[11px] text-[#8B6240] mt-0.5">
                            {PAYMENT_METHOD_LABELS[order.paymentMethod]}
                          </p>
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">
                          <label
                            htmlFor={`order-status-${order.id}`}
                            className="sr-only"
                          >
                            Update status for {order.id}
                          </label>
                          <select
                            id={`order-status-${order.id}`}
                            value={order.orderStatus}
                            onChange={(e) =>
                              onUpdateOrderStatus(
                                order.id,
                                e.target.value as OrderStatus
                              )
                            }
                            className={`min-h-[32px] px-2.5 py-1 rounded-md text-xs font-semibold border border-transparent cursor-pointer ${ORDER_STATUS_META[order.orderStatus].bg} ${ORDER_STATUS_META[order.orderStatus].text}`}
                          >
                            {ALL_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {ORDER_STATUS_META[st].label}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3 pl-3 pr-5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => setSelectedOrder(order)}
                              aria-label={`Inspect order ${order.id}`}
                              className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#4A250A] hover:bg-[#F5EBD6] cursor-pointer"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(order)}
                              aria-label={`Delete order ${order.id}`}
                              className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#8B6240] hover:text-[#B81D18] hover:bg-[#FDECEC] cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Cards */}
            <div className="md:hidden divide-y divide-[#F0E6D2]">
              {filteredOrders.map((order) => {
                const payBadge = PAYMENT_STATUS_META[order.paymentStatus];
                return (
                  <div key={order.id} className="p-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-sm text-[#4A250A] tabular-nums">
                          {order.id} · {order.customerName}
                        </p>
                        <p className="text-xs text-[#7C4F2C] tabular-nums">
                          {order.customerPhone} ·{' '}
                          {PAYMENT_METHOD_LABELS[order.paymentMethod]}
                        </p>
                      </div>
                      <p className="font-bold text-sm text-[#4A250A] tabular-nums">
                        {formatINR(order.total)}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <select
                        value={order.orderStatus}
                        aria-label={`Status for ${order.id}`}
                        onChange={(e) =>
                          onUpdateOrderStatus(
                            order.id,
                            e.target.value as OrderStatus
                          )
                        }
                        className={`min-h-[34px] px-2.5 rounded-md text-xs font-semibold ${ORDER_STATUS_META[order.orderStatus].bg} ${ORDER_STATUS_META[order.orderStatus].text}`}
                      >
                        {ALL_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {ORDER_STATUS_META[st].label}
                          </option>
                        ))}
                      </select>
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`px-2 py-1 rounded-md text-xs font-semibold ${payBadge.bg} ${payBadge.text}`}
                        >
                          {payBadge.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedOrder(order)}
                          className="min-h-[34px] px-2.5 rounded-lg border border-[#DECBA8] text-xs font-semibold text-[#4A250A]"
                        >
                          View
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </section>

      {/* Log Manual Order Drawer */}
      {createOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Log manual order"
        >
          <div
            onClick={() => setCreateOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 bg-[#2C1606]/45 backdrop-blur-[2px]"
          />
          <div className="relative z-10 w-full max-w-xl bg-[#FFFDF8] h-full shadow-2xl border-l border-[#E7DAC1] flex flex-col">
            <div className="px-6 py-4 bg-white border-b border-[#E7DAC1] flex items-center justify-between">
              <div>
                <h2 className="font-display font-bold text-xl text-[#4A250A]">
                  Log Manual Order
                </h2>
                <p className="text-xs text-[#7C4F2C] mt-0.5">
                  Record a WhatsApp or phone order and automatically link its
                  payment and customer record.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                aria-label="Close manual order drawer"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-[#4A250A] hover:bg-[#FAF4E8] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              id="manual-order-form"
              onSubmit={handleSubmitManualOrder}
              noValidate
              className="flex-1 overflow-y-auto px-6 py-5 space-y-5"
            >
              {/* Customer Details */}
              <div className="space-y-3">
                <p className="text-xs font-bold text-[#7C4F2C] uppercase tracking-wide">
                  Customer & Delivery
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="mo-name"
                      className="block text-xs font-semibold text-[#4A250A] mb-1"
                    >
                      Customer Name *
                    </label>
                    <input
                      id="mo-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full name"
                      className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-white border border-[#DECBA8] text-sm text-[#4A250A]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="mo-phone"
                      className="block text-xs font-semibold text-[#4A250A] mb-1"
                    >
                      Mobile / WhatsApp *
                    </label>
                    <input
                      id="mo-phone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="10-digit mobile"
                      className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-white border border-[#DECBA8] text-sm text-[#4A250A] tabular-nums"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="mo-address"
                      className="block text-xs font-semibold text-[#4A250A] mb-1"
                    >
                      Address
                    </label>
                    <input
                      id="mo-address"
                      type="text"
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="House no., street, city"
                      className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-white border border-[#DECBA8] text-sm text-[#4A250A]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="mo-pin"
                      className="block text-xs font-semibold text-[#4A250A] mb-1"
                    >
                      PIN Code
                    </label>
                    <input
                      id="mo-pin"
                      type="text"
                      maxLength={6}
                      value={customerPincode}
                      onChange={(e) => setCustomerPincode(e.target.value)}
                      placeholder="500033"
                      className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-white border border-[#DECBA8] text-sm text-[#4A250A] tabular-nums"
                    />
                  </div>
                </div>
              </div>

              {/* Add Items */}
              <div className="space-y-3 pt-2 border-t border-[#EFE3CC]">
                <p className="text-xs font-bold text-[#7C4F2C] uppercase tracking-wide">
                  Order Items
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-end">
                  <div className="sm:col-span-6">
                    <label
                      htmlFor="mo-product"
                      className="block text-xs font-semibold text-[#4A250A] mb-1"
                    >
                      Product
                    </label>
                    <select
                      id="mo-product"
                      value={selectedProductId}
                      onChange={(e) => setSelectedProductId(e.target.value)}
                      className="w-full min-h-[40px] px-2.5 py-2 rounded-lg bg-white border border-[#DECBA8] text-xs text-[#4A250A]"
                    >
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({formatINR(p.prices[selectedWeight])})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="mo-weight"
                      className="block text-xs font-semibold text-[#4A250A] mb-1"
                    >
                      Pack
                    </label>
                    <select
                      id="mo-weight"
                      value={selectedWeight}
                      onChange={(e) =>
                        setSelectedWeight(e.target.value as WeightOption)
                      }
                      className="w-full min-h-[40px] px-2 py-2 rounded-lg bg-white border border-[#DECBA8] text-xs text-[#4A250A]"
                    >
                      <option value="250g">250g</option>
                      <option value="500g">500g</option>
                      <option value="1kg">1kg</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="mo-qty"
                      className="block text-xs font-semibold text-[#4A250A] mb-1"
                    >
                      Qty
                    </label>
                    <input
                      id="mo-qty"
                      type="number"
                      min={1}
                      max={50}
                      value={selectedQty}
                      onChange={(e) =>
                        setSelectedQty(Math.max(1, Number(e.target.value) || 1))
                      }
                      className="w-full min-h-[40px] px-2.5 py-2 rounded-lg bg-white border border-[#DECBA8] text-xs text-[#4A250A] tabular-nums"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="button"
                      onClick={handleAddLineItem}
                      className="w-full min-h-[40px] px-3 rounded-lg bg-[#4A250A] text-[#FFF9E6] text-xs font-semibold hover:bg-[#3A1C07] cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                </div>

                {lineItems.length > 0 && (
                  <ul className="bg-white border border-[#E7DAC1] rounded-xl divide-y divide-[#F0E6D2]">
                    {lineItems.map((line, idx) => (
                      <li
                        key={`${line.productId}-${line.weight}`}
                        className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold text-[#4A250A] truncate">
                            {line.name}
                          </p>
                          <p className="text-[#7C4F2C] tabular-nums">
                            {line.weight} × {line.quantity} @{' '}
                            {formatINR(line.unitPrice)}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-bold text-[#4A250A] tabular-nums">
                            {formatINR(line.unitPrice * line.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setLineItems((prev) =>
                                prev.filter((_, i) => i !== idx)
                              )
                            }
                            aria-label={`Remove ${line.name}`}
                            className="p-1 text-[#8B6240] hover:text-[#B81D18] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Payment & Channel */}
              <div className="space-y-3 pt-2 border-t border-[#EFE3CC]">
                <p className="text-xs font-bold text-[#7C4F2C] uppercase tracking-wide">
                  Payment & Channel
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label
                      htmlFor="mo-source"
                      className="block text-xs font-semibold text-[#4A250A] mb-1"
                    >
                      Order Source
                    </label>
                    <select
                      id="mo-source"
                      value={source}
                      onChange={(e) => setSource(e.target.value as OrderSource)}
                      className="w-full min-h-[40px] px-2.5 py-2 rounded-lg bg-white border border-[#DECBA8] text-xs text-[#4A250A]"
                    >
                      <option value="whatsapp">WhatsApp</option>
                      <option value="phone">Phone Call</option>
                      <option value="manual">In-Person / Manual</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="mo-method"
                      className="block text-xs font-semibold text-[#4A250A] mb-1"
                    >
                      Payment Method
                    </label>
                    <select
                      id="mo-method"
                      value={paymentMethod}
                      onChange={(e) =>
                        setPaymentMethod(e.target.value as PaymentMethod)
                      }
                      className="w-full min-h-[40px] px-2.5 py-2 rounded-lg bg-white border border-[#DECBA8] text-xs text-[#4A250A]"
                    >
                      <option value="upi">UPI</option>
                      <option value="cod">Cash on Delivery</option>
                      <option value="bank-transfer">Bank Transfer</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="mo-pay-status"
                      className="block text-xs font-semibold text-[#4A250A] mb-1"
                    >
                      Payment Status
                    </label>
                    <select
                      id="mo-pay-status"
                      value={paymentStatus}
                      onChange={(e) =>
                        setPaymentStatus(e.target.value as PaymentStatus)
                      }
                      className="w-full min-h-[40px] px-2.5 py-2 rounded-lg bg-white border border-[#DECBA8] text-xs text-[#4A250A]"
                    >
                      <option value="pending">Pending</option>
                      <option value="paid">Paid</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="mo-ref"
                      className="block text-xs font-semibold text-[#4A250A] mb-1"
                    >
                      UTR / Payment Reference
                    </label>
                    <input
                      id="mo-ref"
                      type="text"
                      value={paymentReference}
                      onChange={(e) => setPaymentReference(e.target.value)}
                      placeholder="Optional UTR or receipt #"
                      className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-white border border-[#DECBA8] text-xs text-[#4A250A]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="mo-notes"
                      className="block text-xs font-semibold text-[#4A250A] mb-1"
                    >
                      Kitchen Notes
                    </label>
                    <input
                      id="mo-notes"
                      type="text"
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                      placeholder="Less oil, gift wrap, dispatch date..."
                      className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-white border border-[#DECBA8] text-xs text-[#4A250A]"
                    />
                  </div>
                </div>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="text-xs font-semibold text-[#B81D18] bg-[#FDECEC] px-3.5 py-2.5 rounded-lg"
                >
                  {formError}
                </p>
              )}
            </form>

            <div className="px-6 py-4 bg-white border-t border-[#E7DAC1] flex items-center justify-between gap-3">
              <div className="text-xs text-[#7C4F2C] tabular-nums">
                <span>Shipping: </span>
                <strong className="text-[#4A250A]">
                  {manualShipping === 0 ? 'Free' : formatINR(manualShipping)}
                </strong>
                <span className="mx-2">·</span>
                <span>Total: </span>
                <strong className="text-sm text-[#B81D18]">
                  {formatINR(manualTotal)}
                </strong>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCreateOpen(false)}
                  className="min-h-[40px] px-4 py-2 rounded-lg border border-[#DECBA8] text-sm font-semibold text-[#4A250A] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="manual-order-form"
                  data-testid="save-manual-order-btn"
                  className="min-h-[40px] px-4 py-2 rounded-lg bg-[#B81D18] text-[#FFF9E6] hover:bg-[#991612] text-sm font-semibold cursor-pointer"
                >
                  Save Order
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Order Details Slide-Over */}
      {activeOrderDetail && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={`Order ${activeOrderDetail.id} details`}
        >
          <div
            onClick={() => setSelectedOrder(null)}
            aria-hidden="true"
            className="fixed inset-0 bg-[#2C1606]/45 backdrop-blur-[2px]"
          />
          <div className="relative z-10 w-full max-w-md bg-[#FFFDF8] h-full shadow-2xl border-l border-[#E7DAC1] flex flex-col">
            <div className="px-6 py-4 bg-white border-b border-[#E7DAC1] flex items-center justify-between">
              <div>
                <h2 className="font-display font-bold text-xl text-[#4A250A] tabular-nums">
                  Order {activeOrderDetail.id}
                </h2>
                <p className="text-xs text-[#7C4F2C] capitalize">
                  {activeOrderDetail.source} ·{' '}
                  {new Date(activeOrderDetail.createdAt).toLocaleString('en-IN')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                aria-label="Close order details"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-[#4A250A] hover:bg-[#FAF4E8] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5 text-sm">
              <div className="bg-white border border-[#E7DAC1] rounded-xl p-4 space-y-1.5">
                <p className="text-xs font-bold text-[#7C4F2C] uppercase tracking-wide">
                  Customer
                </p>
                <p className="font-semibold text-[#4A250A]">
                  {activeOrderDetail.customerName}
                </p>
                <p className="text-xs text-[#6B4223] tabular-nums">
                  {activeOrderDetail.customerPhone}
                </p>
                <p className="text-xs text-[#7C4F2C]">
                  {activeOrderDetail.customerAddress}
                  {activeOrderDetail.customerPincode
                    ? ` — ${activeOrderDetail.customerPincode}`
                    : ''}
                </p>
              </div>

              <div className="bg-white border border-[#E7DAC1] rounded-xl p-4 space-y-2.5">
                <p className="text-xs font-bold text-[#7C4F2C] uppercase tracking-wide">
                  Line Items
                </p>
                <ul className="divide-y divide-[#F0E6D2]">
                  {activeOrderDetail.items.map((item, idx) => (
                    <li
                      key={`${item.productId}-${item.weight}-${idx}`}
                      className="py-2 flex items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-[#4A250A]">
                          {item.name}
                        </p>
                        <p className="text-[#7C4F2C] tabular-nums">
                          {item.weight} × {item.quantity}
                        </p>
                      </div>
                      <span className="font-bold text-[#4A250A] tabular-nums">
                        {formatINR(item.unitPrice * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2 border-t border-[#EFE3CC] space-y-1 text-xs">
                  <div className="flex justify-between text-[#7C4F2C]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">
                      {formatINR(activeOrderDetail.subtotal)}
                    </span>
                  </div>
                  {activeOrderDetail.discountAmount > 0 && (
                    <div className="flex justify-between text-[#15803D]">
                      <span>Promo ({activeOrderDetail.promoCode})</span>
                      <span className="tabular-nums">
                        -{formatINR(activeOrderDetail.discountAmount)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#7C4F2C]">
                    <span>Shipping</span>
                    <span className="tabular-nums">
                      {activeOrderDetail.shippingCost === 0
                        ? 'Free'
                        : formatINR(activeOrderDetail.shippingCost)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1.5 border-t border-[#EFE3CC] font-bold text-sm text-[#4A250A]">
                    <span>Total</span>
                    <span className="tabular-nums text-[#B81D18]">
                      {formatINR(activeOrderDetail.total)}
                    </span>
                  </div>
                </div>
              </div>

              {activeOrderDetail.notes && (
                <div className="bg-white border border-[#E7DAC1] rounded-xl p-4">
                  <p className="text-xs font-bold text-[#7C4F2C] uppercase tracking-wide mb-1">
                    Notes
                  </p>
                  <p className="text-xs text-[#6B4223]">
                    {activeOrderDetail.notes}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Delete Order Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Delete order ${deleteTarget.id}`}
        >
          <div
            onClick={() => setDeleteTarget(null)}
            aria-hidden="true"
            className="fixed inset-0 bg-[#2C1606]/45 backdrop-blur-[2px]"
          />
          <div className="relative z-10 w-full max-w-md bg-white border border-[#E7DAC1] rounded-2xl p-6 shadow-2xl">
            <h2 className="font-display font-bold text-xl text-[#4A250A]">
              Delete Order {deleteTarget.id}?
            </h2>
            <p className="text-sm text-[#6B4223] mt-2 leading-relaxed">
              This removes the order and its linked payment entry from the admin
              ledger.
            </p>
            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="min-h-[40px] px-4 py-2 rounded-lg border border-[#DECBA8] text-sm font-semibold text-[#4A250A] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                data-testid="confirm-delete-order"
                onClick={() => {
                  onDeleteOrder(deleteTarget.id);
                  setDeleteTarget(null);
                }}
                className="min-h-[40px] px-4 py-2 rounded-lg bg-[#B81D18] text-[#FFF9E6] hover:bg-[#991612] text-sm font-semibold cursor-pointer"
              >
                Delete Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
