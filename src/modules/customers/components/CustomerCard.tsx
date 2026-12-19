/**
 * Cartão de cliente usado na listagem no celular.
 * Só mostra os dados recebidos; as ações são avisadas para quem usa o componente.
 */
import { DataTableRowActions } from '@/shared/components/data-table'
import { Card, CardContent } from '@/shared/components/ui/card'
import { customerPermissions } from '../permissions'
import type { Customer } from '../types/customer.model'
import { CustomerStatusBadge } from './CustomerStatusBadge'

interface CustomerCardProps {
  customer: Customer
  /** Chamado quando a pessoa escolhe "Editar". */
  onEdit: (customer: Customer) => void
  /** Chamado quando a pessoa escolhe "Excluir". */
  onDelete: (customer: Customer) => void
}

/** Mostra nome, e-mail e situação de um cliente em formato de cartão. */
export function CustomerCard({ customer, onEdit, onDelete }: CustomerCardProps) {
  return (
    <Card>
      <CardContent className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <p className="truncate font-medium">{customer.name}</p>
          <p className="truncate text-sm text-muted-foreground">{customer.email}</p>
          <CustomerStatusBadge status={customer.status} />
        </div>
        <DataTableRowActions
          itemLabel={customer.name}
          onEdit={() => onEdit(customer)}
          onDelete={() => onDelete(customer)}
          editPermission={customerPermissions.update}
          deletePermission={customerPermissions.delete}
        />
      </CardContent>
    </Card>
  )
}
