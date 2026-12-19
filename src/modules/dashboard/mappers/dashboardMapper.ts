/**
 * Mapper do painel: traduz os dados da API (DTO) para o formato do app (Model).
 */
import { parseDateOnly } from '@/shared/lib/dates'
import type { DashboardMonthDto, DashboardStatDto, DashboardSummaryDto } from '../types/dashboard.dto'
import type { DashboardMonth, DashboardStat, DashboardSummary } from '../types/dashboard.model'

/** Converte um indicador. */
function toStat(dto: DashboardStatDto): DashboardStat {
  return { value: dto.value, change: dto.change }
}

/** Converte os totais de um mês. */
function toMonth(dto: DashboardMonthDto): DashboardMonth {
  return {
    // "Só data": usamos parseDateOnly para não cair no mês anterior por causa do fuso.
    month: parseDateOnly(dto.month),
    revenueCents: dto.revenue_cents,
    orders: dto.orders,
  }
}

/** API → app: converte o resumo do painel. */
export function toDashboardSummary(dto: DashboardSummaryDto): DashboardSummary {
  return {
    revenueCents: toStat(dto.revenue_cents),
    orders: toStat(dto.orders),
    newCustomers: toStat(dto.new_customers),
    activeCustomers: toStat(dto.active_customers),
    monthly: dto.monthly.map(toMonth),
  }
}
