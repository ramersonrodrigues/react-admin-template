/**
 * Rotas públicas do módulo de autenticação (não exigem login).
 * Cada página é baixada só quando a pessoa entra nela (lazy).
 */
import type { RouteObject } from 'react-router'

export const authPublicRoutes: RouteObject[] = [
  {
    path: 'login',
    handle: { title: 'Entrar' },
    lazy: () => import('./pages/LoginPage').then((m) => ({ Component: m.LoginPage })),
  },
  {
    path: 'forgot-password',
    handle: { title: 'Esqueci minha senha' },
    lazy: () => import('./pages/ForgotPasswordPage').then((m) => ({ Component: m.ForgotPasswordPage })),
  },
  {
    path: 'reset-password',
    handle: { title: 'Nova senha' },
    lazy: () => import('./pages/ResetPasswordPage').then((m) => ({ Component: m.ResetPasswordPage })),
  },
]
