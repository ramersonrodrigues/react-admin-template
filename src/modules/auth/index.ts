/**
 * O que o módulo de autenticação oferece para o resto do app.
 * Outros módulos e o app só importam daqui.
 */
export { PublicOnlyRoute } from './components/PublicOnlyRoute'
export { RequireAuth } from './components/RequireAuth'
export { RequirePermission } from './components/RequirePermission'
export { useLogout } from './hooks/useLogout'
export { authPublicRoutes } from './routes'
