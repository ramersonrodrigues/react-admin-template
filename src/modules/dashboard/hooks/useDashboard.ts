/**
 * Regras da tela do painel: busca o resumo e prepara indicadores e gráficos para exibir.
 */
import { useMemo } from 'react'
import { formatMonthShort } from '@/shared/lib/dates'
import { formatNumber } from '@/shared/lib/format'
import { formatMoney } from '@/shared/lib/money'
import { useGetDashboardSummaryQuery } from '../api/dashboardApi'
import { getTrend, type Trend } from '../utils/trend'

/** Identificador de cada indicador (o componente escolhe o ícone por ele). */
export type DashboardStatKey = 'revenue' | 'orders' | 'newCustomers' | 'activeCustomers'

/** Indicador pronto para o cartão. */
export interface DashboardStatView {
  key: DashboardStatKey
  label: string
  value: string
  trend: Trend
}

/** Ponto de um gráfico mensal. */
export interface MonthlyChartPoint {
  label: string
  /** Faturamento em reais (só para o gráfico; contas continuam em centavos). */
  revenue: number
  orders: number
}

/** Entrega tudo que a tela do painel precisa. */
export function useDashboard() {
  const query = useGetDashboardSummaryQuery()
  const summary = query.data

  // Indicadores já formatados para os cartões.
  const stats = useMemo<DashboardStatView[]>(() => {
    if (!summary) return []
    return [
      { key: 'revenue', label: 'Faturamento do mês', value: formatMoney(summary.revenueCents.value), trend: getTrend(summary.revenueCents.change) },
      { key: 'orders', label: 'Pedidos', value: formatNumber(summary.orders.value), trend: getTrend(summary.orders.change) },
      { key: 'newCustomers', label: 'Novos clientes', value: formatNumber(summary.newCustomers.value), trend: getTrend(summary.newCustomers.change) },
      { key: 'activeCustomers', label: 'Clientes ativos', value: formatNumber(summary.activeCustomers.value), trend: getTrend(summary.activeCustomers.change) },
    ]
  }, [summary])

  // Dados dos gráficos, um ponto por mês.
  const monthly = useMemo<MonthlyChartPoint[]>(
    () =>
      summary?.monthly.map((month) => ({
        label: formatMonthShort(month.month),
        revenue: month.revenueCents / 100,
        orders: month.orders,
      })) ?? [],
    [summary],
  )

  return {
    stats,
    monthly,
    isLoading: query.isLoading,
    hasError: query.isError,
    retry: query.refetch,
  }
}
