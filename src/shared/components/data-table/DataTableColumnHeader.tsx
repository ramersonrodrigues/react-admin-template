/**
 * Cabeçalho de coluna que pode ser clicado para ordenar a tabela.
 * Clique: crescente → decrescente → crescente...
 */
import type { Column } from '@tanstack/react-table'
import { Button } from '@/shared/components/ui/button'
import { SortAscIcon, SortDescIcon, SortIcon } from '@/shared/theme/icons'

interface DataTableColumnHeaderProps<TData> {
  column: Column<TData>
  title: string
}

/** Título da coluna com botão de ordenação. */
export function DataTableColumnHeader<TData>({ column, title }: DataTableColumnHeaderProps<TData>) {
  if (!column.getCanSort()) return <span>{title}</span>

  const sorted = column.getIsSorted()
  const Icon = sorted === 'asc' ? SortAscIcon : sorted === 'desc' ? SortDescIcon : SortIcon
  const nextOrderLabel = sorted === 'asc' ? 'decrescente' : 'crescente'

  return (
    <Button
      variant="ghost"
      size="sm"
      className="-ml-2"
      onClick={() => column.toggleSorting(sorted === 'asc')}
      aria-label={`Ordenar por ${title} em ordem ${nextOrderLabel}`}
    >
      {title}
      <Icon className="size-3.5" />
    </Button>
  )
}
