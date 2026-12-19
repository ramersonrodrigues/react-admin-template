/**
 * Rotas da área "Minha conta". A rota "account" é um layout (abas) e cada aba é uma rota filha.
 */
import { Navigate, type RouteObject } from 'react-router'

export const accountRoutes: RouteObject[] = [
  {
    path: 'account',
    handle: { title: 'Minha conta', breadcrumb: 'Minha conta' },
    lazy: () => import('./components/AccountLayout').then((m) => ({ Component: m.AccountLayout })),
    children: [
      // Abrir /account leva direto para a aba de perfil.
      { index: true, element: <Navigate to="profile" replace /> },
      {
        path: 'profile',
        handle: { title: 'Perfil', breadcrumb: 'Perfil' },
        lazy: () => import('./pages/ProfilePage').then((m) => ({ Component: m.ProfilePage })),
      },
      {
        path: 'password',
        handle: { title: 'Senha', breadcrumb: 'Senha' },
        lazy: () => import('./pages/PasswordPage').then((m) => ({ Component: m.PasswordPage })),
      },
      {
        path: 'preferences',
        handle: { title: 'Preferências', breadcrumb: 'Preferências' },
        lazy: () => import('./pages/PreferencesPage').then((m) => ({ Component: m.PreferencesPage })),
      },
    ],
  },
]
