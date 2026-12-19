/**
 * Tipos usados pelo app para listas paginadas.
 * (O formato que a API devolve fica em shared/api/pagination.ts.)
 */

/** Direção da ordenação: crescente (asc) ou decrescente (desc). */
export type SortOrder = 'asc' | 'desc'

/** Parâmetros para pedir uma página de uma lista à API. */
export interface ListParams {
  page: number
  perPage: number
  search?: string
  sort?: string
  order?: SortOrder
}

/** Uma página de uma lista, no formato usado pelo app. */
export interface Paginated<TItem> {
  items: TItem[]
  page: number
  perPage: number
  total: number
  totalPages: number
}
