/**
 * Paginação da listagem: "Página 2 de 5", itens por página e botões de navegação.
 * No celular fica compacta (só os botões de anterior/próxima e o contador).
 */
import { Button } from '@/shared/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/components/ui/select'
import { PER_PAGE_OPTIONS } from '@/shared/hooks/useTableParams'
import { BackIcon, FirstPageIcon, LastPageIcon, NextIcon } from '@/shared/theme/icons'

interface DataTablePaginationProps {
  page: number
  perPage: number
  pageCount: number
  onPageChange: (page: number) => void
  onPerPageChange: (perPage: number) => void
}

/** Controles de paginação. */
export function DataTablePagination({ page, perPage, pageCount, onPageChange, onPerPageChange }: DataTablePaginationProps) {
  const lastPage = Math.max(pageCount, 1)
  const isFirst = page <= 1
  const isLast = page >= lastPage

  return (
    <nav aria-label="Paginação" className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="hidden items-center gap-2 text-sm text-muted-foreground sm:flex">
        <span id="per-page-label">Itens por página</span>
        <Select value={String(perPage)} onValueChange={(value) => onPerPageChange(Number(value))}>
          <SelectTrigger aria-labelledby="per-page-label" className="w-20">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PER_PAGE_OPTIONS.map((option) => (
              <SelectItem key={option} value={String(option)}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center justify-between gap-2 sm:justify-end">
        <span className="text-sm text-muted-foreground" aria-live="polite">
          Página {Math.min(page, lastPage)} de {lastPage}
        </span>
        <div className="flex gap-1">
          <Button variant="outline" size="icon" className="hidden sm:inline-flex" disabled={isFirst} onClick={() => onPageChange(1)} aria-label="Primeira página">
            <FirstPageIcon />
          </Button>
          <Button variant="outline" size="icon" disabled={isFirst} onClick={() => onPageChange(page - 1)} aria-label="Página anterior">
            <BackIcon />
          </Button>
          <Button variant="outline" size="icon" disabled={isLast} onClick={() => onPageChange(page + 1)} aria-label="Próxima página">
            <NextIcon />
          </Button>
          <Button variant="outline" size="icon" className="hidden sm:inline-flex" disabled={isLast} onClick={() => onPageChange(lastPage)} aria-label="Última página">
            <LastPageIcon />
          </Button>
        </div>
      </div>
    </nav>
  )
}
