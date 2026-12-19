/**
 * Página inicial do painel: indicadores e gráficos.
 * Junta o hook (regras) com os componentes (visual).
 */
import { PageHeader } from '@/shared/components/PageHeader'
import { ErrorState } from '@/shared/components/ErrorState'
import { ChartSkeleton, StatCardsSkeleton } from '@/shared/components/skeletons'
import { DashboardStats } from '../components/DashboardStats'
import { OrdersChart } from '../components/OrdersChart'
import { RevenueChart } from '../components/RevenueChart'
import { useDashboard } from '../hooks/useDashboard'

/** Tela do painel. */
export function DashboardPage() {
  const dashboard = useDashboard()

  return (
    <>
      <PageHeader title="Painel" description="Resumo do desempenho do mês." />

      {dashboard.hasError && <ErrorState onRetry={dashboard.retry} />}

      {dashboard.isLoading && (
        <div className="space-y-4">
          <StatCardsSkeleton />
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <ChartSkeleton />
            <ChartSkeleton />
          </div>
        </div>
      )}

      {!dashboard.isLoading && !dashboard.hasError && (
        <div className="space-y-4">
          <DashboardStats stats={dashboard.stats} />
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <RevenueChart data={dashboard.monthly} />
            <OrdersChart data={dashboard.monthly} />
          </div>
        </div>
      )}
    </>
  )
}
