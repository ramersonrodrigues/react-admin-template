/**
 * Tabela de dados padrão das listagens.
 *
 * - Paginação, busca e ordenação acontecem NO SERVIDOR (a tabela só avisa o que mudou).
 * - No celular mostra uma lista de cartões (renderMobileItem); a partir de telas médias, a tabela.
 * - Primeira carga: skeleton. Recarga (trocar página/buscar): mantém os dados com opacidade.
 * - Também mostra os estados de "vazio" e "erro".
 */
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from '@tanstack/react-table'
import type { ReactNode } from 'react'
import { EmptyState } from '@/shared/components/EmptyState'
import { ErrorState } from '@/shared/components/ErrorState'
import { CardListSkeleton, TableSkeleton } from '@/shared/components/skeletons'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/components/ui/table'
import { cn } from '@/shared/lib/utils'
import type { SortOrder } from '@/shared/types'
import { DataTablePagination } from './DataTablePagination'
import { DataTableToolbar } from './DataTableToolbar'

interface DataTableProps<TData> {
  columns: ColumnDef<TData>[]
  data: TData[]
  /** Como identificar cada linha (ex.: (customer) => customer.id). */
  getRowId: (item: TData) => string
  /** Desenha um item no celular (normalmente um cartão). */
  renderMobileItem: (item: TData) => ReactNode
  pageCount: number

  // Estados
  isLoading: boolean
  isRefreshing: boolean
  isEmpty: boolean
  hasError: boolean
  onRetry: () => void
  emptyTitle?: string
  emptyDescription?: string

  // Paginação, busca e ordenação (normalmente vindos de useTableParams)
  page: number
  perPage: number
  search: string
  sort: string
  order: SortOrder
  onPageChange: (page: number) => void
  onPerPageChange: (perPage: number) => void
  onSearchChange: (search: string) => void
  onSortChange: (sort: string, order: SortOrder) => void
  searchPlaceholder?: string
}

/** Listagem completa: busca + tabela (ou cartões no celular) + paginação. */
export function DataTable<TData>({
  columns,
  data,
  getRowId,
  renderMobileItem,
  pageCount,
  isLoading,
  isRefreshing,
  isEmpty,
  hasError,
  onRetry,
  emptyTitle = 'Nenhum registro encontrado',
  emptyDescription,
  page,
  perPage,
  search,
  sort,
  order,
  onPageChange,
  onPerPageChange,
  onSearchChange,
  onSortChange,
  searchPlaceholder,
}: DataTableProps<TData>) {
  // A ordenação atual, no formato que o TanStack Table entende.
  const sorting: SortingState = sort ? [{ id: sort, desc: order === 'desc' }] : []

  const table = useReactTable({
    data,
    columns,
    getRowId,
    getCoreRowModel: getCoreRowModel(),
    // "manual": quem pagina e ordena é o servidor, a tabela só mostra o que recebeu.
    manualPagination: true,
    manualSorting: true,
    pageCount,
    state: { sorting },
    onSortingChange: (updater) => {
      const next = typeof updater === 'function' ? updater(sorting) : updater
      const first = next[0]
      onSortChange(first?.id ?? '', first?.desc ? 'desc' : 'asc')
    },
  })

  /** Escolhe o que mostrar na área de conteúdo, conforme o estado. */
  function renderContent() {
    if (hasError) return <ErrorState onRetry={onRetry} />

    if (isLoading) {
      return (
        <>
          <div className="md:hidden">
            <CardListSkeleton />
          </div>
          <div className="hidden md:block">
            <TableSkeleton columns={columns.length} />
          </div>
        </>
      )
    }

    if (isEmpty) {
      // Com busca ativa, o problema é a busca (e não a lista vazia).
      if (search) return <EmptyState title="Nenhum resultado encontrado" description={`Nada encontrado para "${search}".`} />
      return <EmptyState title={emptyTitle} description={emptyDescription} />
    }

    return (
      // Na recarga, os dados continuam visíveis, só ficam mais claros.
      <div aria-busy={isRefreshing} className={cn('transition-opacity', isRefreshing && 'opacity-60')}>
        {/* Celular: lista de cartões */}
        <ul className="space-y-3 md:hidden">
          {table.getRowModel().rows.map((row) => (
            <li key={row.id}>{renderMobileItem(row.original)}</li>
          ))}
        </ul>

        {/* Telas médias e grandes: tabela */}
        <div className="hidden overflow-hidden rounded-lg border md:block">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id}>
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <DataTableToolbar search={search} onSearchChange={onSearchChange} placeholder={searchPlaceholder} />
      {renderContent()}
      {!hasError && !isLoading && !isEmpty && (
        <DataTablePagination
          page={page}
          perPage={perPage}
          pageCount={pageCount}
          onPageChange={onPageChange}
          onPerPageChange={onPerPageChange}
        />
      )}
    </div>
  )
}
