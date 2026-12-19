/** Definição do módulo de clientes: suas rotas e o item que aparece no menu lateral. */
import { CustomersIcon } from '@/shared/theme/icons'
import type { AppModule } from '@/shared/types'
import { customerPermissions } from './permissions'
import { customerRoutes } from './routes'

export const customersModule: AppModule = {
  id: 'customers',
  routes: customerRoutes,
  nav: [{ title: 'Clientes', to: '/customers', icon: CustomersIcon, permission: customerPermissions.view }],
}
