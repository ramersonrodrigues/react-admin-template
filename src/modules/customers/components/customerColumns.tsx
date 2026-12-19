/**
 * Colunas da tabela de clientes (usada a partir de telas médias).
 * As ações (editar/excluir) são recebidas de fora — a coluna só avisa o clique.
 */
import type { ColumnDef } from '@tanstack/react-table'
import { DataTableColumnHeader, DataTableRowActions } from '@/shared/components/data-table'
import { formatDate } from '@/shared/lib/dates'
import { customerPermissions } from '../permissions'
import type { Customer } from '../types/customer.model'
import { CustomerStatusBadge } from './CustomerStatusBadge'

interface CustomerColumnActions {
  onEdit: (customer: Customer) => void
  onDelete: (customer: Customer) => void
}

/** Monta as colunas da tabela de clientes. */
export function getCustomerColumns({ onEdit, onDelete }: CustomerColumnActions): ColumnDef<Customer>[] {
  return [
    {
      accessorKey: 'name',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Nome" />,
      cell: ({ row }) => <span className="font-medium">{row.original.name}</span>,
    },
    {
      accessorKey: 'email',
      header: ({ column }) => <DataTableColumnHeader column={column} title="E-mail" />,
    },
    {
      accessorKey: 'status',
      enableSorting: false,
      header: 'Situação',
      cell: ({ row }) => <CustomerStatusBadge status={row.original.status} />,
    },
    {
      accessorKey: 'createdAt',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Cadastrado em" />,
      cell: ({ row }) => formatDate(row.original.createdAt),
    },
    {
      id: 'actions',
      enableSorting: false,
      header: () => <span className="sr-only">Ações</span>,
      cell: ({ row }) => (
        <div className="flex justify-end">
          <DataTableRowActions
            itemLabel={row.original.name}
            onEdit={() => onEdit(row.original)}
            onDelete={() => onDelete(row.original)}
            editPermission={customerPermissions.update}
            deletePermission={customerPermissions.delete}
          />
        </div>
      ),
    },
  ]
}
