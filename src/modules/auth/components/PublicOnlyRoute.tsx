/**
 * Guarda de rota para páginas públicas (login, esqueci a senha):
 * quem já está logado é levado para a página que tentou abrir antes (ou para o painel).
 * É também quem faz o redirecionamento logo depois do login.
 */
import { Navigate, Outlet, useLocation, type Location } from 'react-router'
import { useAppSelector } from '@/app/hooks'
import { selectIsAuthenticated } from '@/shared/session'

/** Rota de layout só para quem NÃO está logado. */
export function PublicOnlyRoute() {
  const isAuthenticated = useAppSelector(selectIsAuthenticated)
  const location = useLocation()

  if (isAuthenticated) {
    // O RequireAuth guarda em "from" o endereço que a pessoa tentou abrir sem estar logada.
    const from = (location.state as { from?: Location } | null)?.from
    return <Navigate to={from ? `${from.pathname}${from.search}` : '/dashboard'} replace />
  }
  return <Outlet />
}
