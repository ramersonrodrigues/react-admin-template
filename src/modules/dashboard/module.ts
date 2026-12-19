/** Definição do módulo do painel: suas rotas e o item no menu lateral. */
import { DashboardIcon } from '@/shared/theme/icons'
import type { AppModule } from '@/shared/types'
import { dashboardRoutes } from './routes'

export const dashboardModule: AppModule = {
  id: 'dashboard',
  routes: dashboardRoutes,
  nav: [{ title: 'Painel', to: '/dashboard', icon: DashboardIcon }],
}
