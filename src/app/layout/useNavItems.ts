/**
 * Hook que monta os itens do menu lateral a partir dos módulos registrados,
 * escondendo os itens que o usuário não tem permissão para ver.
 */
import { useMemo } from 'react'
import { useAppSelector } from '@/app/hooks'
import { selectCurrentUser } from '@/shared/session'
import type { NavItem } from '@/shared/types'
import { modules } from '../modules'

/** @returns itens do menu que o usuário pode ver. */
export function useNavItems(): NavItem[] {
  const user = useAppSelector(selectCurrentUser)

  return useMemo(
    () =>
      modules
        .flatMap((module) => module.nav ?? [])
        .filter((item) => !item.permission || (user?.permissions.includes(item.permission) ?? false)),
    [user],
  )
}
