/**
 * Hook que guarda página, busca e ordenação de uma listagem NA URL.
 *
 * Ex.: /customers?page=2&search=ana&sort=name&order=asc
 * Vantagens: ao recarregar a página ou voltar do formulário, a lista continua do mesmo jeito,
 * e dá para compartilhar o link com os filtros aplicados.
 */
import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router'
import type { ListParams, SortOrder } from '@/shared/types'

/** Valores usados quando a URL não diz nada. */
interface TableDefaults {
  perPage?: number
  sort?: string
  order?: SortOrder
}

/** Quantidades de itens por página que a pessoa pode escolher. */
export const PER_PAGE_OPTIONS = [10, 20, 50]

/** Lê um número positivo da URL; se não for válido, usa o valor padrão. */
function readPositiveNumber(value: string | null, fallback: number): number {
  const number = Number(value)
  return Number.isInteger(number) && number > 0 ? number : fallback
}

/** @param defaults valores iniciais de itens por página e ordenação. */
export function useTableParams(defaults: TableDefaults = {}) {
  const [searchParams, setSearchParams] = useSearchParams()

  const page = readPositiveNumber(searchParams.get('page'), 1)
  const perPage = readPositiveNumber(searchParams.get('perPage'), defaults.perPage ?? 10)
  const search = searchParams.get('search') ?? ''
  const sort = searchParams.get('sort') ?? defaults.sort ?? ''
  const order: SortOrder = searchParams.get('order') === 'desc' ? 'desc' : (defaults.order ?? 'asc')

  /** Atualiza alguns valores na URL, mantendo os outros. Valores vazios são removidos. */
  const update = useCallback(
    (changes: Record<string, string | number | undefined>) => {
      setSearchParams(
        (current) => {
          const next = new URLSearchParams(current)
          for (const [key, value] of Object.entries(changes)) {
            if (value === undefined || value === '') next.delete(key)
            else next.set(key, String(value))
          }
          return next
        },
        // replace: não cria uma entrada nova no histórico a cada letra digitada ou página trocada.
        { replace: true },
      )
    },
    [setSearchParams],
  )

  const handlers = useMemo(
    () => ({
      onPageChange: (newPage: number) => update({ page: newPage }),
      // Mudar a quantidade por página, a busca ou a ordenação volta para a página 1.
      onPerPageChange: (newPerPage: number) => update({ perPage: newPerPage, page: undefined }),
      onSearchChange: (newSearch: string) => update({ search: newSearch, page: undefined }),
      onSortChange: (newSort: string, newOrder: SortOrder) => update({ sort: newSort, order: newOrder, page: undefined }),
    }),
    [update],
  )

  // Parâmetros prontos para enviar à API (só muda quando algum valor muda de verdade).
  const params = useMemo<ListParams>(
    () => ({ page, perPage, search: search || undefined, sort: sort || undefined, order: sort ? order : undefined }),
    [page, perPage, search, sort, order],
  )

  return {
    params,
    state: { page, perPage, search, sort, order },
    handlers,
  }
}
