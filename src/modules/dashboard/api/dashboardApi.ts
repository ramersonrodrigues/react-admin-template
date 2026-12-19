/**
 * Chamadas à API do painel.
 */
import { baseApi } from '@/shared/api/baseApi'
import { toDashboardSummary } from '../mappers/dashboardMapper'
import type { DashboardSummaryDto } from '../types/dashboard.dto'
import type { DashboardSummary } from '../types/dashboard.model'

export const dashboardApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /** Busca os indicadores e os totais por mês. */
    getDashboardSummary: build.query<DashboardSummary, void>({
      query: () => '/dashboard/summary',
      transformResponse: (dto: DashboardSummaryDto) => toDashboardSummary(dto),
      providesTags: ['Dashboard'],
    }),
  }),
})

export const { useGetDashboardSummaryQuery } = dashboardApi
