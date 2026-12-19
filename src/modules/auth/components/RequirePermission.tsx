/**
 * Guarda de permissões: confere a permissão pedida por cada rota aberta (handle.permission).
 * Se faltar alguma, mostra "Acesso negado" no lugar da página.
 */
import { Outlet, useMatches } from 'react-router'
import { useAppSelector } from '@/app/hooks'
import { selectCurrentUser } from '@/shared/session'
import type { RouteHandle } from '@/shared/types'
import { AccessDenied } from './AccessDenied'

/** Rota de layout que confere as permissões das rotas filhas. */
export function RequirePermission() {
  const matches = useMatches()
  const user = useAppSelector(selectCurrentUser)

  // Junta as permissões pedidas por todas as rotas abertas (ex.: /customers e /customers/new).
  const requiredPermissions = matches
    .map((match) => (match.handle as RouteHandle | undefined)?.permission)
    .filter((permission): permission is string => Boolean(permission))

  const allowed = requiredPermissions.every((permission) => user?.permissions.includes(permission))

  return allowed ? <Outlet /> : <AccessDenied />
}
