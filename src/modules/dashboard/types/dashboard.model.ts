/**
 * Formato dos dados do painel usado DENTRO do app.
 */

/** Um indicador: valor e variação (em fração, 0.08 = +8%). */
export interface DashboardStat {
  value: number
  change: number
}

/** Totais de um mês, prontos para os gráficos. */
export interface DashboardMonth {
  month: Date
  /** Faturamento em centavos. */
  revenueCents: number
  orders: number
}

/** Resumo do painel. */
export interface DashboardSummary {
  revenueCents: DashboardStat
  orders: DashboardStat
  newCustomers: DashboardStat
  activeCustomers: DashboardStat
  monthly: DashboardMonth[]
}
