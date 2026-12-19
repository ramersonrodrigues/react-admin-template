/**
 * Grade de cartões de indicadores do painel.
 * Uma coluna no celular, duas em telas pequenas e quatro em telas grandes.
 */
import { StatCard } from '@/shared/components/StatCard'
import { ActivityIcon, NewCustomersIcon, OrdersIcon, RevenueIcon, type AppIcon } from '@/shared/theme/icons'
import type { DashboardStatKey, DashboardStatView } from '../hooks/useDashboard'

/** Ícone de cada indicador. */
const iconByKey: Record<DashboardStatKey, AppIcon> = {
  revenue: RevenueIcon,
  orders: OrdersIcon,
  newCustomers: NewCustomersIcon,
  activeCustomers: ActivityIcon,
}

interface DashboardStatsProps {
  stats: DashboardStatView[]
}

/** Mostra os indicadores em cartões. */
export function DashboardStats({ stats }: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <StatCard
          key={stat.key}
          label={stat.label}
          value={stat.value}
          icon={iconByKey[stat.key]}
          trend={stat.trend}
          hint="vs. mês anterior"
        />
      ))}
    </div>
  )
}
