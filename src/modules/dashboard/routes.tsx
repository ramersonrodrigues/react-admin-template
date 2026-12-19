/** Rotas do módulo do painel. */
import type { RouteObject } from 'react-router'

export const dashboardRoutes: RouteObject[] = [
  {
    path: 'dashboard',
    handle: { title: 'Painel', breadcrumb: 'Painel' },
    lazy: () => import('./pages/DashboardPage').then((m) => ({ Component: m.DashboardPage })),
  },
]
