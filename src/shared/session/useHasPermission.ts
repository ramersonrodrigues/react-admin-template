/**
 * Hook que responde: "o usuário logado tem esta permissão?".
 */
import { useSelector } from 'react-redux'
import { selectCurrentUser } from './sessionSlice'

/**
 * @param permission permissão a conferir (ex.: 'customers.delete'). Sem permissão = sempre true.
 * @returns true se o usuário pode.
 */
export function useHasPermission(permission?: string): boolean {
  const user = useSelector(selectCurrentUser)
  if (!permission) return true
  return user?.permissions.includes(permission) ?? false
}
