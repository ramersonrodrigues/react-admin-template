/**
 * Mostra o conteúdo só se o usuário tiver a permissão.
 * Uso: <Can permission="customers.create"><Button>Novo</Button></Can>
 *
 * Lembrete: isso só ESCONDE o botão. Quem realmente protege os dados é o backend.
 */
import type { ReactNode } from 'react'
import { useHasPermission } from './useHasPermission'

interface CanProps {
  /** Permissão necessária (ex.: 'customers.delete'). */
  permission?: string
  children: ReactNode
  /** O que mostrar quando não tem permissão (por padrão, nada). */
  fallback?: ReactNode
}

/** Renderiza os filhos apenas quando o usuário tem a permissão informada. */
export function Can({ permission, children, fallback = null }: CanProps) {
  const allowed = useHasPermission(permission)
  return <>{allowed ? children : fallback}</>
}
