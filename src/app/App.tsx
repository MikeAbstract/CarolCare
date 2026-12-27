import { useEffect, useState, type FormEvent } from 'react'
import { AuthScreen, useAuth } from '../features/auth'
import {
  AbcDistributionCard,
  InventoryModelsView,
  InventoryTableCard,
  ProductDetailContent,
  ProductFormContent,
  ReportsView,
  SuppliersView,
  initialProductForm,
  inventoryExportService,
  useInventory,
  type AbcClass,
  type Product,
  type ProductFormValues,
} from '../features/inventory'
import {
  MonitoringCard,
  activeSensorsCount,
  totalSensorsCount,
} from '../features/iot-monitoring'
import { AlertsContent } from '../features/notifications'
import { TraceabilityCard } from '../features/traceability'
import { DrawerDialog } from '../shared/components/DrawerDialog'
import { Header } from '../shared/components/Header'
import { Icon } from '../shared/components/Icon'
import { MetricCard } from '../shared/components/MetricCard'
import { ProfileContent } from '../shared/components/ProfileContent'
import { Sidebar } from '../shared/components/Sidebar'
import { ToastNotice } from '../shared/components/ToastNotice'
import { navItems, viewSummaries } from '../shared/constants/navigation'
import { useCurrentDate } from '../shared/hooks/useCurrentDate'
import { money, units } from '../shared/utils/formatters'
import { env } from '../core/config/env'

type ModalType = 'add' | 'edit' | 'detail' | 'alerts' | 'profile' | null

const modalTitles: Record<Exclude<ModalType, null>, string> = {
  add: 'Registrar producto',
  edit: 'Actualizar inventario',
  detail: 'Detalle del producto',
  alerts: 'Notificaciones',
  profile: 'Perfil de usuario',
}

function App() {
  const {
    user,
    canWrite,
    authError,
    isSubmitting,
    login,
    register,
    logout,
    sessions,
    currentSessionId,
    isLoadingSessions,
    sessionsError,
    loadSessions,
    clearError,
  } = useAuth()
  const {
    products,
    visibleProducts,
    isSaving,
    isDeleting,
    error: inventoryError,
    totalUnits,
    totalValue,
    lowStockProducts,
    suppliers,
    query,
    setQuery,
    stage,
    setStage,
    status,
    setStatus,
    abc,
    setAbc,
    supplier,
    setSupplier,
    showFilters,
    setShowFilters,
    resetFilters,
    saveProduct,
    deleteProduct,
    refreshProducts,
  } = useInventory({ enabled: Boolean(user) })

  const { formattedDate, isoDate } = useCurrentDate()
  const [view, setView] = useState<number>(0)
  const [showMenu, setShowMenu] = useState(false)
  const [modal, setModal] = useState<ModalType>(null)
  const [selected, setSelected] = useState<Product | null>(null)
  const [form, setForm] = useState<ProductFormValues>(initialProductForm)
  const [notice, setNotice] = useState('')
  const [alertsRead, setAlertsRead] = useState(false)

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), 3500)
    return () => window.clearTimeout(timer)
  }, [notice])

  useEffect(() => {
    if (modal === 'profile') void loadSessions()
  }, [modal, loadSessions])

  const go = (next: number) => {
    setView(next)
    resetFilters()
    setShowMenu(false)
  }

  const openForm = (product?: Product) => {
    setSelected(product ?? null)
    setForm(product ?? initialProductForm)
    setModal(product ? 'edit' : 'add')
  }

  const updateFormField = <K extends keyof ProductFormValues>(
    key: K,
    value: ProductFormValues[K],
  ) => {
    setForm(prev => ({ ...prev, [key]: value }))
  }

  const handleSaveProduct = async (e: FormEvent) => {
    e.preventDefault()
    const ok = await saveProduct(form, selected)
    if (!ok) return
    setAlertsRead(false)
    setModal(null)
    setNotice(selected ? 'Registro actualizado' : 'Producto registrado')
  }

  const handleDeleteProduct = async (id: number) => {
    const product = products.find(item => item.id === id)
    if (!product || !window.confirm(`¿Eliminar el producto "${product.name}"?`)) return

    const ok = await deleteProduct(id)
    if (!ok) return
    setModal(null)
    setSelected(null)
    setNotice('Producto eliminado')
  }

  const handleExportCsv = () => {
    inventoryExportService.exportCsv(products)
    setNotice('Reporte CSV descargado')
  }

  const handleToggleAbc = (abcClass: AbcClass) => {
    if (view !== 0) go(1)
    setAbc(abc === abcClass ? '' : abcClass)
    setShowFilters(true)
  }

  const handleLogout = () => {
    setModal(null)
    setShowMenu(false)
    setView(0)
    resetFilters()
    void logout()
  }

  if (!user) {
    return (
      <AuthScreen
        error={authError}
        isSubmitting={isSubmitting}
        onLogin={login}
        onRegister={register}
        onClearError={clearError}
      />
    )
  }

  const inventorySection = (
    <InventoryTableCard
      products={visibleProducts}
      totalCount={products.length}
      suppliers={suppliers}
      query={query}
      stage={stage}
      status={status}
      abc={abc}
      supplier={supplier}
      showFilters={showFilters}
      showFooterLink={view === 0}
      onToggleFilters={() => setShowFilters(!showFilters)}
      onStatusChange={setStatus}
      onAbcChange={setAbc}
      onSupplierChange={setSupplier}
      onClearStage={() => setStage(null)}
      onClearSupplier={() => setSupplier('')}
      onClearQuery={() => setQuery('')}
      onSelectProduct={product => {
        setSelected(product)
        setModal('detail')
      }}
      onViewAll={() => go(1)}
    />
  )

  return (
    <div className="min-h-screen bg-mist text-sm text-ink">
      <Sidebar
        user={user}
        view={view}
        showMenu={showMenu}
        onCloseMenu={() => setShowMenu(false)}
        onNavigate={go}
        onOpenProfile={() => setModal('profile')}
        onLogout={handleLogout}
      />

      <div className="min-w-0 lg:ml-[232px]">
        <Header
          query={query}
          showMenu={showMenu}
          alertsRead={alertsRead}
          unreadAlertsCount={lowStockProducts.length + 1}
          onOpenMenu={() => setShowMenu(true)}
          onQueryChange={value => {
            if (![0, 1, 2].includes(view)) go(1)
            setQuery(value)
          }}
          onAddProduct={canWrite ? () => openForm() : undefined}
          onOpenAlerts={() => {
            setAlertsRead(true)
            setModal('alerts')
          }}
        />

        <main className="mx-auto max-w-[1600px] px-4 pt-6 pb-8 sm:px-6 xl:px-8">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="mb-1.5 flex items-center gap-2 text-xs font-extrabold tracking-[.16em] text-emerald">
                <span className="size-1.5 rounded-full bg-[#228471]" /> OPERACIONES / INVENTARIO
              </p>
              <h1 className="text-[32px] leading-[1.12] font-extrabold tracking-[-.045em] text-ink sm:text-[38px]">
                {view === 0 ? 'Resumen de inventario' : navItems[view][0]}
              </h1>
              <p className="mt-2 text-muted">{viewSummaries[view]}</p>
            </div>
            <div className="flex min-h-10 items-center gap-2 rounded-[9px] border border-line bg-white px-3 font-semibold text-muted">
              <Icon name="calendar" size={17} className="text-emerald" />
              <time dateTime={isoDate}>{formattedDate}</time>
            </div>
          </div>

          {inventoryError && (
            <div
              role="alert"
              className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#f0c77c] bg-[#fff4df] px-4 py-3 text-sm font-semibold text-[#815000]"
            >
              <span className="flex items-center gap-2">
                <Icon name="alert" size={18} />
                {inventoryError}
              </span>
              <button
                type="button"
                onClick={() => void refreshProducts()}
                className="font-bold underline underline-offset-2 hover:text-ink"
              >
                Reintentar
              </button>
            </div>
          )}

          {view === 0 && (
            <div className="grid gap-5">
              <section
                aria-label="Indicadores de inventario"
                className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
              >
                <MetricCard
                  title="Total en stock"
                  value={units(totalUnits)}
                  icon="box"
                  tone="bg-[#e3f1eb] text-emerald"
                >
                  <span className="font-bold text-emerald">{products.length} productos</span>
                  <span>· unidades registradas</span>
                </MetricCard>
                <MetricCard
                  title="Valor del inventario"
                  value={money(totalValue)}
                  icon="wallet"
                  tone="bg-[#e3f1eb] text-emerald"
                >
                  <span>Valor de existencias · USD</span>
                </MetricCard>
                <MetricCard
                  title="Alertas de reposición"
                  value={units(lowStockProducts.length)}
                  icon="alert"
                  tone="bg-[#fff0d6] text-[#8a5100]"
                >
                  <span className="font-bold text-[#845100]">Stock bajo</span>
                  <span>· por debajo del mínimo</span>
                </MetricCard>
                <MetricCard
                  title="Sensores IoT activos"
                  value={`${activeSensorsCount} / ${totalSensorsCount}`}
                  icon="radio"
                  tone="bg-[#e7f0fb] text-[#38648b]"
                >
                  <span className="size-1.5 rounded-full bg-[#258366]" />
                  <span>22,4 °C · 48 % HR</span>
                </MetricCard>
              </section>

              <TraceabilityCard
                products={products}
                selectedStage={stage}
                onSelectStage={setStage}
              />

              <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.97fr)_minmax(0,1fr)]">
                {inventorySection}
                <div className="grid gap-5">
                  <MonitoringCard showFooterLink onViewSensors={() => go(3)} />
                  <AbcDistributionCard
                    products={products}
                    selectedAbc={abc}
                    onToggleAbc={handleToggleAbc}
                  />
                </div>
              </div>
            </div>
          )}

          {view === 1 && inventorySection}

          {view === 2 && (
            <div className="grid gap-5">
              <TraceabilityCard
                products={products}
                selectedStage={stage}
                onSelectStage={setStage}
              />
              {inventorySection}
            </div>
          )}

          {view === 3 && (
            <div className="max-w-2xl">
              <MonitoringCard showFooterLink={false} onViewSensors={() => go(3)} />
            </div>
          )}

          {view === 4 && (
            <InventoryModelsView
              products={products}
              selectedAbc={abc}
              onToggleAbc={handleToggleAbc}
            />
          )}

          {view === 5 && (
            <SuppliersView
              products={products}
              suppliers={suppliers}
              onSelectSupplier={s => {
                go(1)
                setSupplier(s)
              }}
            />
          )}

          {view === 6 && (
            <ReportsView
              products={products}
              totalUnits={totalUnits}
              totalValue={totalValue}
              lowStockCount={lowStockProducts.length}
              selectedAbc={abc}
              onToggleAbc={handleToggleAbc}
              onExportCsv={handleExportCsv}
            />
          )}

          <footer className="mt-5 text-muted">CarolCare · Gestión de inventario</footer>
        </main>
      </div>

      <DrawerDialog
        open={modal !== null}
        title={modal ? modalTitles[modal] : ''}
        onClose={() => setModal(null)}
      >
        {(modal === 'add' || modal === 'edit') && (
          <ProductFormContent
            form={form}
            selected={selected}
            isSaving={isSaving}
            onChange={updateFormField}
            onCancel={() => setModal(null)}
            onSubmit={handleSaveProduct}
          />
        )}
        {modal === 'detail' && selected && (
          <ProductDetailContent
            product={selected}
            isDeleting={isDeleting}
            onEdit={canWrite ? openForm : undefined}
            onDelete={canWrite ? handleDeleteProduct : undefined}
          />
        )}
        {modal === 'alerts' && (
          <AlertsContent
            lowStockProducts={lowStockProducts}
            onSelectProduct={product => {
              setSelected(product)
              setModal('detail')
            }}
            onViewSensors={() => {
              go(3)
              setModal(null)
            }}
          />
        )}
        {modal === 'profile' && (
          <ProfileContent
            user={user}
            sessions={sessions}
            currentSessionId={currentSessionId}
            isLoadingSessions={isLoadingSessions}
            sessionsError={sessionsError}
            isMockMode={env.useMockApi}
            onLogout={handleLogout}
            onRefreshSessions={() => void loadSessions()}
          />
        )}
      </DrawerDialog>

      <ToastNotice message={notice} />
    </div>
  )
}

export default App
