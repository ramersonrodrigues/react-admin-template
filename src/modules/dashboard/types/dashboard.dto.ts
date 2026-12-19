/**
 * Formato dos dados do painel EXATAMENTE como a API envia.
 * Só as pastas api/ e mappers/ devem usar estes tipos.
 */

/** Um indicador com o valor atual e a variação em relação ao período anterior. */
export interface DashboardStatDto {
  value: number
  /** Variação em fração: 0.08 = +8%, -0.03 = -3%. */
  change: number
}

/** Totais de um mês. */
export interface DashboardMonthDto {
  month: string // só data, "AAAA-MM-01"
  revenue_cents: number
  orders: number
}

/** Resumo do painel. */
export interface DashboardSummaryDto {
  revenue_cents: DashboardStatDto
  orders: DashboardStatDto
  new_customers: DashboardStatDto
  active_customers: DashboardStatDto
  monthly: DashboardMonthDto[]
}
