/** Rotas do módulo de clientes. Cada página é carregada só quando a pessoa entra nela (lazy). */
import type { RouteObject } from 'react-router'
import { customerPermissions } from './permissions'

export const customerRoutes: RouteObject[] = [
  {
    path: 'customers',
    handle: { title: 'Clientes', breadcrumb: 'Clientes', permission: customerPermissions.view },
    children: [
      {
        index: true,
        lazy: () => import('./pages/CustomersListPage').then((m) => ({ Component: m.CustomersListPage })),
      },
      {
        path: 'new',
        handle: { title: 'Novo cliente', breadcrumb: 'Novo', permission: customerPermissions.create },
        lazy: () => import('./pages/CustomerCreatePage').then((m) => ({ Component: m.CustomerCreatePage })),
      },
      {
        path: ':id/edit',
        handle: { title: 'Editar cliente', breadcrumb: 'Editar', permission: customerPermissions.update },
        lazy: () => import('./pages/CustomerEditPage').then((m) => ({ Component: m.CustomerEditPage })),
      },
    ],
  },
]
