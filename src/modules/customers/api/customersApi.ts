/**
 * Chamadas à API de clientes.
 * Cada resposta passa pelo mapper, então o resto do app só enxerga o formato "Customer".
 */
import { baseApi } from '@/shared/api/baseApi'
import { toPaginated, type PaginatedDto } from '@/shared/api/pagination'
import type { ListParams, Paginated } from '@/shared/types'
import { toCustomer, toCustomerListParams, toCustomerPayload } from '../mappers/customerMapper'
import type { CustomerFormValues } from '../schemas/customerSchema'
import type { CustomerDto } from '../types/customer.dto'
import type { Customer } from '../types/customer.model'

export const customersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /** Lista clientes com paginação, busca e ordenação. */
    listCustomers: build.query<Paginated<Customer>, ListParams>({
      query: (params) => ({ url: '/customers', params: toCustomerListParams(params) }),
      transformResponse: (dto: PaginatedDto<CustomerDto>) => toPaginated(dto, toCustomer),
      // "Tags" dizem ao RTK Query quais dados recarregar depois de criar/editar/excluir.
      providesTags: (result) => [
        { type: 'Customer', id: 'LIST' },
        ...(result?.items.map(({ id }) => ({ type: 'Customer' as const, id })) ?? []),
      ],
    }),
    /** Busca um cliente pelo id. */
    getCustomer: build.query<Customer, string>({
      query: (id) => `/customers/${id}`,
      transformResponse: (dto: CustomerDto) => toCustomer(dto),
      providesTags: (_result, _error, id) => [{ type: 'Customer', id }],
    }),
    /** Cria um cliente. */
    createCustomer: build.mutation<Customer, CustomerFormValues>({
      query: (values) => ({ url: '/customers', method: 'POST', body: toCustomerPayload(values) }),
      transformResponse: (dto: CustomerDto) => toCustomer(dto),
      invalidatesTags: [{ type: 'Customer', id: 'LIST' }, 'Dashboard'],
    }),
    /** Atualiza um cliente. */
    updateCustomer: build.mutation<Customer, { id: string; values: CustomerFormValues }>({
      query: ({ id, values }) => ({ url: `/customers/${id}`, method: 'PUT', body: toCustomerPayload(values) }),
      transformResponse: (dto: CustomerDto) => toCustomer(dto),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Customer', id }, { type: 'Customer', id: 'LIST' }],
    }),
    /** Exclui um cliente. */
    deleteCustomer: build.mutation<void, string>({
      query: (id) => ({ url: `/customers/${id}`, method: 'DELETE' }),
      invalidatesTags: (_result, _error, id) => [{ type: 'Customer', id }, { type: 'Customer', id: 'LIST' }, 'Dashboard'],
    }),
  }),
})

export const {
  useListCustomersQuery,
  useGetCustomerQuery,
  useCreateCustomerMutation,
  useUpdateCustomerMutation,
  useDeleteCustomerMutation,
} = customersApi
