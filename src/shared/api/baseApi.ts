/**
 * API base do RTK Query.
 *
 * Começa vazia: cada módulo "injeta" os seus endereços com baseApi.injectEndpoints(...).
 * As "tags" são etiquetas que ligam dados entre si: quando um cliente é criado, por exemplo,
 * a etiqueta 'Customer' avisa o RTK Query para recarregar a lista de clientes.
 * Ao criar um módulo novo, acrescente a etiqueta dele em tagTypes.
 */
import { createApi } from '@reduxjs/toolkit/query/react'
import { baseQueryWithReauth } from './baseQueryWithReauth'

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Customer', 'Dashboard', 'Account'],
  endpoints: () => ({}),
})
