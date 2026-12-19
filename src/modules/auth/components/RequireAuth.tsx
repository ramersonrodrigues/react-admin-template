/**
 * Guarda de rota: só deixa passar quem está logado.
 * Quem não está logado vai para o login, levando junto o endereço que tentou abrir
 * (para voltar a ele depois de entrar).
 */
import { Navigate, Outlet, useLocation } from 'react-router'
import { useAppSelector } from '@/app/hooks'
import { selectIsAuthenticated } from '@/shared/session'

/** Rota de layout que exige login. */
export function RequireAuth() {
  const isAuthenticated = useAppSelector(selectIsAuthenticated)
  const location = useLocation()

  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location }} />
  return <Outlet />
}
