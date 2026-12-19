/**
 * Listas paginadas: formato da API (DTO) e conversão para o formato do app.
 */
import type { Paginated } from '@/shared/types'

/** Lista paginada como a API devolve: { data: [...], meta: {...} }. */
export interface PaginatedDto<TItemDto> {
  data: TItemDto[]
  meta: {
    page: number
    perPage: number
    total: number
    totalPages: number
  }
}

/**
 * API → app: converte uma lista paginada, aplicando o mapper em cada item.
 * @param dto resposta da API.
 * @param mapItem função que converte um item (ex.: toCustomer).
 */
export function toPaginated<TItemDto, TItem>(
  dto: PaginatedDto<TItemDto>,
  mapItem: (itemDto: TItemDto) => TItem,
): Paginated<TItem> {
  return {
    items: dto.data.map(mapItem),
    page: dto.meta.page,
    perPage: dto.meta.perPage,
    total: dto.meta.total,
    totalPages: dto.meta.totalPages,
  }
}
