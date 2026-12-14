import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  CreditCard,
  Download,
  Edit3,
  Inbox,
  LayoutDashboard,
  Menu,
  Package,
  Plus,
  RotateCcw,
  Search,
  Settings,
  ShoppingBag,
  Star,
  Trash2,
  UserPlus,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import {
  BRAND_LOGO_PATH,
  CATEGORIES,
  type CategoryKey,
  type Product,
} from '../data/catalog';
import {
  computeCatalogStats,
  createProduct,
  deleteProduct,
  duplicateProduct,
  filterAdminProducts,
  toggleProductBestseller,
  toggleProductStock,
  updateProduct,
  type AdminSortOption,
  type AdminStockFilter,
  type ProductDraft,
} from '../utils/adminLogic';
import {
  addAdminInquiry,
  addAdminUser,
  addPromoCode,
  computeAdminOverviewMetrics,
  deleteAdminInquiry,
  deleteAdminOrder,
  deleteAdminUser,
  deletePromoCode,
  recordOrderAndPayment,
  toggleAdminUserStatus,
  togglePromoCode,
  updateAdminUser,
  updateInquiryStatus,
  updateOrderStatus,
  updatePaymentRecord,
  type AdminOpsState,
  type InquiryStatus,
  type InquiryType,
  type OrderStatus,
  type PaymentStatus,
  type PromoDraft,
  type RecordOrderInput,
  type StoreSettings,
  type UserDraft,
} from '../utils/adminOpsLogic';
import { formatINR } from '../utils/storeLogic';
import { AdminProductDrawer } from './AdminProductDrawer';
import { ChiliIcon, PickleImage } from './BrandMotifs';
import {
  AdminOverviewSection,
  type AdminSectionKey,
} from './admin/AdminOverviewSection';
import { AdminUsersSection } from './admin/AdminUsersSection';
import { AdminOrdersSection } from './admin/AdminOrdersSection';
import { AdminPaymentsSection } from './admin/AdminPaymentsSection';
import {
  AdminInquiriesSection,
  AdminSettingsSection,
} from './admin/AdminOperationsSection';

interface AdminPageProps {
  products: Product[];
  adminOps: AdminOpsState;
  onChangeProducts: (next: Product[]) => void;
  onChangeAdminOps: (next: AdminOpsState) => void;
  onResetDefaults: () => void;
  onNavigateStorefront: () => void;
}

const SECTION_LABELS: Record<AdminSectionKey, string> = {
  overview: 'Overview',
  products: 'Products',
  orders: 'Orders',
  payments: 'Payments',
  users: 'Users',
  inquiries: 'Inquiries & Club',
  settings: 'Promos & Settings',
};

function downloadJsonFile(filename: string, payload: unknown): void {
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function AdminPage({
  products,
  adminOps,
  onChangeProducts,
  onChangeAdminOps,
  onResetDefaults,
  onNavigateStorefront,
}: AdminPageProps) {
  const [activeSection, setActiveSection] =
    useState<AdminSectionKey>('overview');
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');
  const [stockFilter, setStockFilter] = useState<AdminStockFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<AdminSortOption>('default');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [openCreateUserSignal, setOpenCreateUserSignal] = useState(0);
  const [openCreateOrderSignal, setOpenCreateOrderSignal] = useState(0);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDeleteTarget(null);
        setResetConfirmOpen(false);
        setSidebarOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const catalogStats = useMemo(() => computeCatalogStats(products), [products]);
  const overviewMetrics = useMemo(
    () => computeAdminOverviewMetrics(products, adminOps),
    [products, adminOps]
  );

  const filteredProducts = useMemo(
    () =>
      filterAdminProducts(products, {
        category: activeCategory,
        stockFilter,
        searchQuery,
        sortBy,
      }),
    [products, activeCategory, stockFilter, searchQuery, sortBy]
  );

  const activeCategoryLabel =
    CATEGORIES.find((c) => c.key === activeCategory)?.label ?? 'All Menu';

  // ---- Product Handlers ----
  const openCreateProductDrawer = () => {
    setActiveSection('products');
    setEditingProduct(null);
    setDrawerOpen(true);
  };

  const openEditProductDrawer = (product: Product) => {
    setEditingProduct(product);
    setDrawerOpen(true);
  };

  const handleSaveProduct = (draft: ProductDraft, editingId: string | null) => {
    if (editingId) {
      onChangeProducts(updateProduct(products, editingId, draft));
      setToastMessage(`Saved changes to “${draft.name.trim()}”.`);
    } else {
      const { catalog: next, created } = createProduct(products, draft);
      onChangeProducts(next);
      setActiveCategory('all');
      setStockFilter('all');
      setSearchQuery('');
      setToastMessage(`Added “${created.name}” to the storefront catalog.`);
    }
    setDrawerOpen(false);
    setEditingProduct(null);
  };

  const handleDuplicate = (product: Product) => {
    const { catalog: next, duplicated } = duplicateProduct(products, product.id);
    if (duplicated) {
      onChangeProducts(next);
      setToastMessage(`Duplicated “${product.name}”.`);
    }
  };

  const handleConfirmDeleteProduct = () => {
    if (!deleteTarget) return;
    onChangeProducts(deleteProduct(products, deleteTarget.id));
    setToastMessage(`Deleted “${deleteTarget.name}”.`);
    setDeleteTarget(null);
  };

  const handleToggleStock = (product: Product) => {
    onChangeProducts(toggleProductStock(products, product.id));
    const nowInStock = product.inStock === false;
    setToastMessage(
      nowInStock
        ? `Marked “${product.name}” back in stock.`
        : `Marked “${product.name}” out of stock.`
    );
  };

  const handleToggleBestseller = (product: Product) => {
    onChangeProducts(toggleProductBestseller(products, product.id));
  };

  const handleExportCatalogJson = () => {
    downloadJsonFile('druvikas-kitchen-catalog.json', products);
    setToastMessage(`Exported ${products.length} products as JSON.`);
  };

  const handleConfirmReset = () => {
    onResetDefaults();
    setActiveCategory('all');
    setStockFilter('all');
    setSearchQuery('');
    setSortBy('default');
    setResetConfirmOpen(false);
    setToastMessage('Catalog restored to the default 47 menu items.');
  };

  // ---- Users, Orders, Payments, Inquiries, Promos & Settings Handlers ----
  const handleAddUser = (draft: UserDraft) => {
    const { state, created } = addAdminUser(adminOps, draft);
    onChangeAdminOps(state);
    setToastMessage(`Added user “${created.name}”.`);
  };

  const handleUpdateUser = (userId: string, draft: UserDraft) => {
    onChangeAdminOps(updateAdminUser(adminOps, userId, draft));
    setToastMessage(`Updated “${draft.name.trim()}”.`);
  };

  const handleToggleUserStatus = (userId: string) => {
    const target = adminOps.users.find((u) => u.id === userId);
    onChangeAdminOps(toggleAdminUserStatus(adminOps, userId));
    if (target) {
      setToastMessage(
        target.status === 'active'
          ? `Blocked “${target.name}”.`
          : `Reactivated “${target.name}”.`
      );
    }
  };

  const handleDeleteUser = (userId: string) => {
    const target = adminOps.users.find((u) => u.id === userId);
    onChangeAdminOps(deleteAdminUser(adminOps, userId));
    if (target) setToastMessage(`Removed user “${target.name}”.`);
  };

  const handleCreateManualOrder = (input: RecordOrderInput) => {
    const { state, order } = recordOrderAndPayment(adminOps, input);
    onChangeAdminOps(state);
    setToastMessage(`Logged order ${order.id} for ${order.customerName}.`);
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    onChangeAdminOps(updateOrderStatus(adminOps, orderId, status));
    setToastMessage(`Updated order ${orderId} status.`);
  };

  const handleDeleteOrder = (orderId: string) => {
    onChangeAdminOps(deleteAdminOrder(adminOps, orderId));
    setToastMessage(`Deleted order ${orderId}.`);
  };

  const handleUpdatePayment = (
    paymentId: string,
    updates: { status: PaymentStatus; referenceId?: string; notes?: string }
  ) => {
    onChangeAdminOps(updatePaymentRecord(adminOps, paymentId, updates));
    setToastMessage(`Payment updated to ${updates.status}.`);
  };

  const handleAddInquiry = (input: {
    type: InquiryType;
    name: string;
    contact: string;
    details: string;
  }) => {
    const { state } = addAdminInquiry(adminOps, input);
    onChangeAdminOps(state);
    setToastMessage(`Saved inquiry from ${input.name}.`);
  };

  const handleUpdateInquiryStatus = (id: string, status: InquiryStatus) => {
    onChangeAdminOps(updateInquiryStatus(adminOps, id, status));
  };

  const handleDeleteInquiry = (id: string) => {
    onChangeAdminOps(deleteAdminInquiry(adminOps, id));
    setToastMessage('Deleted inquiry.');
  };

  const handleAddPromo = (draft: PromoDraft) => {
    onChangeAdminOps(addPromoCode(adminOps, draft));
    setToastMessage(`Created promo code ${draft.code.toUpperCase()}.`);
  };

  const handleTogglePromo = (code: string) => {
    onChangeAdminOps(togglePromoCode(adminOps, code));
  };

  const handleDeletePromo = (code: string) => {
    onChangeAdminOps(deletePromoCode(adminOps, code));
    setToastMessage(`Removed promo code ${code}.`);
  };

  const handleSaveSettings = (nextSettings: StoreSettings) => {
    onChangeAdminOps({ ...adminOps, settings: nextSettings });
    setToastMessage('Store payment & shipping settings updated.');
  };

  const triggerQuickAddUser = () => {
    setActiveSection('users');
    setOpenCreateUserSignal((n) => n + 1);
  };

  const triggerQuickLogOrder = () => {
    setActiveSection('orders');
    setOpenCreateOrderSignal((n) => n + 1);
  };

  const navItems: Array<{
    key: AdminSectionKey;
    label: string;
    icon: typeof LayoutDashboard;
    count?: number;
  }> = [
    { key: 'overview', label: 'Overview', icon: LayoutDashboard },
    {
      key: 'products',
      label: 'Products',
      icon: Package,
      count: products.length,
    },
    {
      key: 'orders',
      label: 'Orders',
      icon: ShoppingBag,
      count: adminOps.orders.length,
    },
    {
      key: 'payments',
      label: 'Payments',
      icon: CreditCard,
      count: adminOps.payments.length,
    },
    {
      key: 'users',
      label: 'Users',
      icon: Users,
      count: adminOps.users.length,
    },
    {
      key: 'inquiries',
      label: 'Inquiries & Club',
      icon: Inbox,
      count: adminOps.inquiries.length,
    },
    { key: 'settings', label: 'Promos & Settings', icon: Settings },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-[#E7DAC1]">
      {/* Brand Lockup */}
      <div className="h-16 px-5 border-b border-[#E7DAC1] flex items-center justify-between gap-2 shrink-0">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigateStorefront();
          }}
          aria-label="Druvika's Kitchen Storefront"
          className="flex items-center min-w-0"
        >
          <img
            src={BRAND_LOGO_PATH}
            alt="Druvika's Kitchen"
            referrerPolicy="no-referrer"
            className="h-10 w-auto object-contain"
          />
        </a>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          className="lg:hidden w-8 h-8 rounded-lg flex items-center justify-center text-[#4A250A] hover:bg-[#F7EFE0] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Primary Workspace Navigation */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        <nav aria-label="Admin workspace">
          <p className="px-3 mb-2 text-xs font-semibold text-[#8B6240]">
            Workspace
          </p>
          <ul className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.key;
              return (
                <li key={item.key}>
                  <button
                    type="button"
                    data-testid={`admin-nav-${item.key}`}
                    onClick={() => {
                      setActiveSection(item.key);
                      setSidebarOpen(false);
                    }}
                    className={`w-full min-h-[40px] px-3 py-2 rounded-lg flex items-center justify-between gap-2 text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#FFF5DC] text-[#B81D18] font-semibold'
                        : 'text-[#4A250A] hover:bg-[#FAF4E8]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.count !== undefined && (
                      <span className="text-xs tabular-nums text-[#7C4F2C]">
                        {item.count}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Contextual Product Categories Sub-nav when on Products */}
        {activeSection === 'products' && (
          <nav aria-label="Catalog categories">
            <p className="px-3 mb-2 text-xs font-semibold text-[#8B6240]">
              Catalog Categories
            </p>
            <ul className="space-y-1">
              {CATEGORIES.map((category) => {
                const active =
                  activeCategory === category.key && stockFilter === 'all';
                const count = catalogStats.byCategory[category.key] ?? 0;
                return (
                  <li key={category.key}>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCategory(category.key);
                        setStockFilter('all');
                        setSidebarOpen(false);
                      }}
                      className={`w-full min-h-[36px] px-3 py-1.5 rounded-lg flex items-center justify-between gap-2 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#FAF1DC] text-[#B81D18] font-semibold'
                          : 'text-[#6B4223] hover:bg-[#FAF4E8]'
                      }`}
                    >
                      <span className="truncate">{category.label}</span>
                      <span className="tabular-nums text-[#8B6240]">
                        {count}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>

      {/* Bottom Data Utilities */}
      <div className="p-3 border-t border-[#E7DAC1] space-y-1.5 shrink-0">
        <button
          type="button"
          onClick={handleExportCatalogJson}
          className="w-full min-h-[38px] px-3 py-2 rounded-lg flex items-center gap-2.5 text-xs font-semibold text-[#4A250A] hover:bg-[#FAF4E8] transition-colors cursor-pointer"
        >
          <Download className="w-4 h-4 text-[#7C4F2C]" />
          <span>Export Catalog JSON</span>
        </button>

        <button
          type="button"
          onClick={() => setResetConfirmOpen(true)}
          className="w-full min-h-[38px] px-3 py-2 rounded-lg flex items-center gap-2.5 text-xs font-semibold text-[#7C4F2C] hover:text-[#B81D18] hover:bg-[#FDF2F2] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset Default Menu</span>
        </button>
      </div>
    </div>
  );

  // Context-aware primary button in top bar
  const primaryTopAction = (() => {
    if (activeSection === 'users') {
      return (
        <button
          type="button"
          onClick={triggerQuickAddUser}
          data-testid="admin-add-user"
          className="min-h-[40px] px-4 py-2 rounded-lg bg-[#B81D18] text-[#FFF9E6] hover:bg-[#991612] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <UserPlus className="w-4 h-4 shrink-0" />
          <span>Add User</span>
        </button>
      );
    }
    if (
      activeSection === 'orders' ||
      activeSection === 'overview' ||
      activeSection === 'payments'
    ) {
      return (
        <button
          type="button"
          onClick={triggerQuickLogOrder}
          data-testid="admin-log-order"
          className="min-h-[40px] px-4 py-2 rounded-lg bg-[#B81D18] text-[#FFF9E6] hover:bg-[#991612] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4 shrink-0" />
          <span>Log Order</span>
        </button>
      );
    }
    return (
      <button
        type="button"
        onClick={openCreateProductDrawer}
        data-testid="admin-add-product"
        className="min-h-[40px] px-4 py-2 rounded-lg bg-[#B81D18] text-[#FFF9E6] hover:bg-[#991612] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Plus className="w-4 h-4 shrink-0" />
        <span>Add Product</span>
      </button>
    );
  })();

  return (
    <div className="min-h-screen bg-[#FAF6EC] text-[#4A250A] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[252px] shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 bg-[#2C1606]/45"
          />
          <aside className="relative z-10 w-[264px] max-w-[85vw] h-full">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar Contract: Breadcrumb Left, 2 Actions Right */}
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-[#E7DAC1] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin navigation"
              className="lg:hidden w-10 h-10 rounded-lg border border-[#E7DAC1] flex items-center justify-center text-[#4A250A] hover:bg-[#FAF4E8] shrink-0 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-sm min-w-0"
            >
              <span className="hidden sm:inline text-[#7C4F2C] whitespace-nowrap">
                Admin
              </span>
              <span
                aria-hidden="true"
                className="hidden sm:inline text-[#C9B38D]"
              >
                /
              </span>
              <span className="font-semibold text-[#4A250A] whitespace-nowrap">
                {SECTION_LABELS[activeSection]}
              </span>
              {activeSection === 'products' && (
                <>
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline text-[#C9B38D]"
                  >
                    /
                  </span>
                  <span className="hidden sm:inline text-[#7C4F2C] truncate">
                    {stockFilter === 'bestsellers'
                      ? 'Bestsellers'
                      : stockFilter === 'out-of-stock'
                        ? 'Out of Stock'
                        : activeCategoryLabel}
                  </span>
                </>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateStorefront();
              }}
              className="min-h-[40px] px-3.5 py-2 rounded-lg border border-[#DECBA8] bg-white text-[#4A250A] hover:border-[#4A250A] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">View Storefront</span>
              <span className="sm:hidden">Store</span>
            </a>

            {primaryTopAction}
          </div>
        </header>

        {/* Main Content Viewport */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-[1320px] w-full mx-auto space-y-6">
          {activeSection === 'overview' && (
            <AdminOverviewSection
              metrics={overviewMetrics}
              recentOrders={adminOps.orders}
              recentInquiries={adminOps.inquiries}
              onNavigateSection={setActiveSection}
              onQuickAddProduct={openCreateProductDrawer}
              onQuickLogOrder={triggerQuickLogOrder}
              onQuickAddUser={triggerQuickAddUser}
            />
          )}

          {activeSection === 'users' && (
            <AdminUsersSection
              users={adminOps.users}
              openCreateSignal={openCreateUserSignal}
              onAddUser={handleAddUser}
              onUpdateUser={handleUpdateUser}
              onToggleStatus={handleToggleUserStatus}
              onDeleteUser={handleDeleteUser}
              onExportUsers={() => {
                downloadJsonFile('druvikas-kitchen-users.json', adminOps.users);
                setToastMessage(`Exported ${adminOps.users.length} users.`);
              }}
            />
          )}

          {activeSection === 'orders' && (
            <AdminOrdersSection
              orders={adminOps.orders}
              products={products}
              settings={adminOps.settings}
              openCreateSignal={openCreateOrderSignal}
              onCreateManualOrder={handleCreateManualOrder}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onDeleteOrder={handleDeleteOrder}
              onExportOrders={() => {
                downloadJsonFile(
                  'druvikas-kitchen-orders.json',
                  adminOps.orders
                );
                setToastMessage(`Exported ${adminOps.orders.length} orders.`);
              }}
            />
          )}

          {activeSection === 'payments' && (
            <AdminPaymentsSection
              payments={adminOps.payments}
              settings={adminOps.settings}
              onSaveSettings={handleSaveSettings}
              onUpdatePayment={handleUpdatePayment}
              onExportPayments={() => {
                downloadJsonFile(
                  'druvikas-kitchen-payments.json',
                  adminOps.payments
                );
                setToastMessage(
                  `Exported ${adminOps.payments.length} payment records.`
                );
              }}
              onNavigateOrders={() => setActiveSection('orders')}
            />
          )}

          {activeSection === 'inquiries' && (
            <AdminInquiriesSection
              inquiries={adminOps.inquiries}
              onAddInquiry={handleAddInquiry}
              onUpdateStatus={handleUpdateInquiryStatus}
              onDeleteInquiry={handleDeleteInquiry}
            />
          )}

          {activeSection === 'settings' && (
            <AdminSettingsSection
              promos={adminOps.promos}
              settings={adminOps.settings}
              onAddPromo={handleAddPromo}
              onTogglePromo={handleTogglePromo}
              onDeletePromo={handleDeletePromo}
              onSaveSettings={handleSaveSettings}
            />
          )}

          {activeSection === 'products' && (
            <>
              {/* Catalog Summary Strip */}
              <section
                aria-label="Catalog summary"
                className="bg-white border border-[#E7DAC1] rounded-xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-[#EFE3CC]"
              >
                <div className="p-4 sm:p-5">
                  <p className="text-xs font-medium text-[#7C4F2C]">
                    Total Products
                  </p>
                  <p
                    data-testid="stat-total-products"
                    className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#4A250A] tabular-nums"
                  >
                    {catalogStats.total}
                  </p>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-xs font-medium text-[#7C4F2C]">In Stock</p>
                  <p
                    data-testid="stat-in-stock"
                    className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#16A34A] tabular-nums"
                  >
                    {catalogStats.inStockCount}
                  </p>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-xs font-medium text-[#7C4F2C]">
                    Out of Stock
                  </p>
                  <p
                    data-testid="stat-out-of-stock"
                    className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#D97706] tabular-nums"
                  >
                    {catalogStats.outOfStockCount}
                  </p>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-xs font-medium text-[#7C4F2C]">
                    Bestsellers
                  </p>
                  <p
                    data-testid="stat-bestsellers"
                    className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#B81D18] tabular-nums"
                  >
                    {catalogStats.bestsellerCount}
                  </p>
                </div>
              </section>

              {/* Filter & Search Toolbar */}
              <section className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1">
                  <div className="relative flex-1 max-w-md">
                    <Search className="w-4 h-4 text-[#8B6240] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <label htmlFor="admin-product-search" className="sr-only">
                      Search products by English or Telugu name
                    </label>
                    <input
                      id="admin-product-search"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search English or Telugu name, ingredient, ID..."
                      className="w-full min-h-[42px] pl-10 pr-4 py-2 rounded-lg bg-white border border-[#DECBA8] text-sm text-[#4A250A] placeholder:text-[#9A7452] focus:outline-2 focus:outline-[#B81D18]"
                    />
                  </div>

                  <div
                    role="group"
                    aria-label="Filter by availability"
                    className="inline-flex items-center p-1 rounded-lg bg-[#EFE6D2] self-start"
                  >
                    {(
                      [
                        { key: 'all', label: 'All' },
                        { key: 'in-stock', label: 'In Stock' },
                        { key: 'out-of-stock', label: 'Out of Stock' },
                        { key: 'bestsellers', label: 'Bestsellers' },
                      ] as const
                    ).map((tab) => {
                      const active = stockFilter === tab.key;
                      return (
                        <button
                          key={tab.key}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setStockFilter(tab.key)}
                          className={`min-h-[34px] px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-white text-[#4A250A] shadow-xs'
                              : 'text-[#7C4F2C] hover:text-[#4A250A]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                  <p className="text-xs text-[#7C4F2C] tabular-nums whitespace-nowrap">
                    Showing {filteredProducts.length} of {products.length}
                  </p>

                  <div className="flex items-center gap-1.5">
                    <label
                      htmlFor="admin-sort-select"
                      className="text-xs font-medium text-[#7C4F2C] whitespace-nowrap"
                    >
                      Sort:
                    </label>
                    <select
                      id="admin-sort-select"
                      value={sortBy}
                      onChange={(e) =>
                        setSortBy(e.target.value as AdminSortOption)
                      }
                      className="min-h-[40px] px-3 py-1.5 rounded-lg bg-white border border-[#DECBA8] text-xs font-semibold text-[#4A250A] cursor-pointer"
                    >
                      <option value="default">Menu Order</option>
                      <option value="name-asc">Name A–Z</option>
                      <option value="price-asc">250g Price: Low–High</option>
                      <option value="price-desc">250g Price: High–Low</option>
                      <option value="spice-desc">Spiciest First</option>
                    </select>
                  </div>
                </div>
              </section>

              {/* Product Data Grid */}
              <section className="bg-white border border-[#E7DAC1] rounded-xl overflow-hidden">
                {filteredProducts.length === 0 ? (
                  <div className="py-16 px-6 text-center">
                    <Package className="w-10 h-10 text-[#C4A87E] mx-auto mb-3" />
                    <h2 className="font-display font-bold text-lg text-[#4A250A]">
                      No products match this view
                    </h2>
                    <p className="text-sm text-[#7C4F2C] mt-1 max-w-md mx-auto">
                      Clear your active filters or add a new homemade pickle,
                      podi, chutney, or snack to the catalog.
                    </p>
                    <div className="mt-5 flex items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveCategory('all');
                          setStockFilter('all');
                          setSearchQuery('');
                        }}
                        className="min-h-[40px] px-4 py-2 rounded-lg border border-[#DECBA8] text-sm font-semibold text-[#4A250A] hover:bg-[#FAF4E8] cursor-pointer"
                      >
                        Clear Filters
                      </button>
                      <button
                        type="button"
                        onClick={openCreateProductDrawer}
                        className="min-h-[40px] px-4 py-2 rounded-lg bg-[#B81D18] text-[#FFF9E6] text-sm font-semibold hover:bg-[#991612] cursor-pointer"
                      >
                        Add Product
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="hidden md:block overflow-x-auto">
                      <table
                        data-testid="admin-products-table"
                        className="w-full text-left border-collapse"
                      >
                        <thead>
                          <tr className="border-b border-[#E7DAC1] bg-[#FDFBF5] text-xs font-semibold text-[#7C4F2C]">
                            <th className="py-3 pl-5 pr-3">Product</th>
                            <th className="py-3 px-3">Category</th>
                            <th className="py-3 px-3 text-right">250g</th>
                            <th className="py-3 px-3 text-right">500g</th>
                            <th className="py-3 px-3 text-right">1kg</th>
                            <th className="py-3 px-3">Spice</th>
                            <th className="py-3 px-3">Status</th>
                            <th className="py-3 px-3 text-center">Star</th>
                            <th className="py-3 pl-3 pr-5 text-right">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F0E6D2] text-sm">
                          {filteredProducts.map((product) => {
                            const isInStock = product.inStock !== false;
                            return (
                              <tr
                                key={product.id}
                                data-testid={`admin-row-${product.id}`}
                                className="hover:bg-[#FFFBF0] transition-colors"
                              >
                                <td className="py-3 pl-5 pr-3">
                                  <div className="flex items-center gap-3 min-w-[220px]">
                                    <div className="w-11 h-11 rounded-lg overflow-hidden bg-[#F7EBD5] border border-[#E9DEC8] shrink-0">
                                      <PickleImage
                                        src={product.image}
                                        alt={product.imageAlt}
                                        fallbackTitle={product.shortName}
                                        visualKind="photo"
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                    <div className="min-w-0">
                                      <div className="flex items-center gap-2">
                                        <p className="font-semibold text-[#4A250A] truncate">
                                          {product.name}
                                        </p>
                                        {product.isNonVeg && (
                                          <span className="text-[11px] font-bold text-[#B81D18] shrink-0">
                                            Non-Veg
                                          </span>
                                        )}
                                      </div>
                                      <p className="text-xs text-[#7C4F2C] truncate">
                                        {product.nameTe} ·{' '}
                                        {product.keyIngredient}
                                      </p>
                                    </div>
                                  </div>
                                </td>

                                <td className="py-3 px-3 text-xs text-[#6B4223] whitespace-nowrap">
                                  {product.categoryLabel}
                                </td>

                                <td className="py-3 px-3 text-right font-semibold text-[#4A250A] tabular-nums whitespace-nowrap">
                                  {formatINR(product.prices['250g'])}
                                </td>

                                <td className="py-3 px-3 text-right text-[#6B4223] tabular-nums whitespace-nowrap">
                                  {formatINR(product.prices['500g'])}
                                </td>

                                <td className="py-3 px-3 text-right text-[#6B4223] tabular-nums whitespace-nowrap">
                                  {formatINR(product.prices['1kg'])}
                                </td>

                                <td className="py-3 px-3 whitespace-nowrap">
                                  <div
                                    className="inline-flex items-center gap-0.5"
                                    aria-label={`Spice level ${product.spiceLevel} out of 5`}
                                  >
                                    {[1, 2, 3, 4, 5].map((lvl) => (
                                      <ChiliIcon
                                        key={lvl}
                                        filled={lvl <= product.spiceLevel}
                                        className="w-3 h-3"
                                      />
                                    ))}
                                  </div>
                                </td>

                                <td className="py-3 px-3 whitespace-nowrap">
                                  <button
                                    type="button"
                                    onClick={() => handleToggleStock(product)}
                                    aria-label={`Toggle stock for ${product.name}`}
                                    className={`inline-flex items-center gap-1.5 min-h-[32px] px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                                      isInStock
                                        ? 'bg-[#EAF7EE] text-[#15803D] hover:bg-[#DCF1E2]'
                                        : 'bg-[#FEF3E2] text-[#B45309] hover:bg-[#FDE6C4]'
                                    }`}
                                  >
                                    {isInStock ? (
                                      <>
                                        <CheckCircle2 className="w-3.5 h-3.5" />
                                        <span>In Stock</span>
                                      </>
                                    ) : (
                                      <>
                                        <XCircle className="w-3.5 h-3.5" />
                                        <span>Out of Stock</span>
                                      </>
                                    )}
                                  </button>
                                </td>

                                <td className="py-3 px-3 text-center">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleToggleBestseller(product)
                                    }
                                    aria-label={
                                      product.isBestseller
                                        ? `Remove ${product.name} from bestsellers`
                                        : `Mark ${product.name} as bestseller`
                                    }
                                    aria-pressed={Boolean(product.isBestseller)}
                                    className="w-8 h-8 rounded-lg inline-flex items-center justify-center hover:bg-[#FAF1DC] transition-colors cursor-pointer"
                                  >
                                    <Star
                                      className={`w-4 h-4 ${
                                        product.isBestseller
                                          ? 'fill-[#F59E0B] text-[#D97706]'
                                          : 'text-[#C8B28E]'
                                      }`}
                                    />
                                  </button>
                                </td>

                                <td className="py-3 pl-3 pr-5 text-right whitespace-nowrap">
                                  <div className="inline-flex items-center gap-1">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        openEditProductDrawer(product)
                                      }
                                      aria-label={`Edit ${product.name}`}
                                      className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#4A250A] hover:bg-[#F5EBD6] transition-colors cursor-pointer"
                                    >
                                      <Edit3 className="w-4 h-4" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleDuplicate(product)}
                                      aria-label={`Duplicate ${product.name}`}
                                      className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#6B4223] hover:bg-[#F5EBD6] transition-colors cursor-pointer"
                                    >
                                      <Copy className="w-4 h-4" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setDeleteTarget(product)}
                                      aria-label={`Delete ${product.name}`}
                                      className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#8B6240] hover:text-[#B81D18] hover:bg-[#FDECEC] transition-colors cursor-pointer"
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

                    {/* Mobile Stacked Rows */}
                    <div className="md:hidden divide-y divide-[#F0E6D2]">
                      {filteredProducts.map((product) => {
                        const isInStock = product.inStock !== false;
                        return (
                          <div
                            key={product.id}
                            className="p-4 flex flex-col gap-3"
                          >
                            <div className="flex items-start gap-3">
                              <div className="w-14 h-14 rounded-lg overflow-hidden bg-[#F7EBD5] border border-[#E9DEC8] shrink-0">
                                <PickleImage
                                  src={product.image}
                                  alt={product.imageAlt}
                                  fallbackTitle={product.shortName}
                                  visualKind="photo"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="font-semibold text-sm text-[#4A250A] leading-snug">
                                  {product.name}
                                </p>
                                <p className="text-xs text-[#7C4F2C] truncate mt-0.5">
                                  {product.nameTe} · {product.categoryLabel}
                                </p>
                                <p className="text-xs font-semibold text-[#4A250A] tabular-nums mt-1.5">
                                  250g {formatINR(product.prices['250g'])} ·
                                  500g {formatINR(product.prices['500g'])} · 1kg{' '}
                                  {formatINR(product.prices['1kg'])}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center justify-between gap-2 pt-1">
                              <button
                                type="button"
                                onClick={() => handleToggleStock(product)}
                                className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                                  isInStock
                                    ? 'bg-[#EAF7EE] text-[#15803D]'
                                    : 'bg-[#FEF3E2] text-[#B45309]'
                                }`}
                              >
                                {isInStock ? 'In Stock' : 'Out of Stock'}
                              </button>

                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => openEditProductDrawer(product)}
                                  aria-label={`Edit ${product.name}`}
                                  className="min-h-[36px] px-3 rounded-lg border border-[#DECBA8] text-xs font-semibold text-[#4A250A] cursor-pointer"
                                >
                                  Edit
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setDeleteTarget(product)}
                                  aria-label={`Delete ${product.name}`}
                                  className="min-h-[36px] px-2.5 rounded-lg border border-[#F2CACA] text-[#B81D18] cursor-pointer"
                                >
                                  <Trash2 className="w-4 h-4" />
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
            </>
          )}
        </main>
      </div>

      {/* Add / Edit Product Slide-Over Drawer */}
      <AdminProductDrawer
        open={drawerOpen}
        editingProduct={editingProduct}
        defaultCategory={activeCategory === 'all' ? 'pickles' : activeCategory}
        onClose={() => {
          setDrawerOpen(false);
          setEditingProduct(null);
        }}
        onSave={handleSaveProduct}
      />

      {/* Delete Product Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Confirm deletion of ${deleteTarget.name}`}
        >
          <div
            onClick={() => setDeleteTarget(null)}
            aria-hidden="true"
            className="fixed inset-0 bg-[#2C1606]/45 backdrop-blur-[2px]"
          />
          <div className="relative z-10 w-full max-w-md bg-white border border-[#E7DAC1] rounded-2xl p-6 shadow-2xl">
            <h2 className="font-display font-bold text-xl text-[#4A250A]">
              Delete “{deleteTarget.name}”?
            </h2>
            <p className="text-sm text-[#6B4223] mt-2 leading-relaxed">
              This removes the item from both the admin catalog and the live
              storefront menu.
            </p>
            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="min-h-[40px] px-4 py-2 rounded-lg border border-[#DECBA8] text-sm font-semibold text-[#4A250A] hover:bg-[#FAF4E8] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                data-testid="confirm-delete-product"
                onClick={handleConfirmDeleteProduct}
                className="min-h-[40px] px-4 py-2 rounded-lg bg-[#B81D18] text-[#FFF9E6] hover:bg-[#991612] text-sm font-semibold cursor-pointer"
              >
                Delete Product
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reset Defaults Confirmation Modal */}
      {resetConfirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Reset catalog to defaults"
        >
          <div
            onClick={() => setResetConfirmOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 bg-[#2C1606]/45 backdrop-blur-[2px]"
          />
          <div className="relative z-10 w-full max-w-md bg-white border border-[#E7DAC1] rounded-2xl p-6 shadow-2xl">
            <h2 className="font-display font-bold text-xl text-[#4A250A]">
              Reset to default 47 items?
            </h2>
            <p className="text-sm text-[#6B4223] mt-2 leading-relaxed">
              All custom edits, new products, and stock overrides will be
              replaced with Druvika’s Kitchen’s original 47-item menu. Users,
              orders, and payments are not affected.
            </p>
            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setResetConfirmOpen(false)}
                className="min-h-[40px] px-4 py-2 rounded-lg border border-[#DECBA8] text-sm font-semibold text-[#4A250A] hover:bg-[#FAF4E8] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                data-testid="confirm-reset-catalog"
                onClick={handleConfirmReset}
                className="min-h-[40px] px-4 py-2 rounded-lg bg-[#4A250A] text-[#FFF9E6] hover:bg-[#3A1C07] text-sm font-semibold cursor-pointer"
              >
                Reset Catalog
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#4A250A] text-[#FFF9E6] px-4 py-3 rounded-xl shadow-lg flex items-center gap-2.5 text-sm font-medium"
        >
          <CheckCircle2 className="w-4 h-4 text-[#FFC815] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
