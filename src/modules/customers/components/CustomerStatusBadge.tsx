/**
 * Etiqueta da situação do cliente ("Ativo" / "Inativo").
 * Usa texto + cor, nunca só cor (acessibilidade).
 */
import { Badge } from '@/shared/components/ui/badge'
import type { CustomerStatus } from '../types/customer.model'

/** Mostra a situação do cliente. */
export function CustomerStatusBadge({ status }: { status: CustomerStatus }) {
  return status === 'active' ? <Badge>Ativo</Badge> : <Badge variant="secondary">Inativo</Badge>
}
