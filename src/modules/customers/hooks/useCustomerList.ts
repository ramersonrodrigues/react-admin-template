/**
 * Regras da tela de listagem de clientes.
 * Busca os dados, controla paginação/busca/ordenação e cuida da exclusão.
 * A página só usa o que este hook devolve — ela não precisa saber COMO isso funciona.
 */
import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { useTableParams } from '@/shared/hooks/useTableParams'
import { getErrorMessage } from '@/shared/lib/errors'
import { useDeleteCustomerMutation, useListCustomersQuery } from '../api/customersApi'
import type { Customer } from '../types/customer.model'

// Lista vazia fixa: evita criar um array novo a cada renderização enquanto os dados não chegam.
const noCustomers: Customer[] = []

/** Entrega tudo que a tela de listagem de clientes precisa. */
export function useCustomerList() {
  const navigate = useNavigate()
  const table = useTableParams({ sort: 'name' })
  const query = useListCustomersQuery(table.params)
  const [deleteCustomerRequest, deleteState] = useDeleteCustomerMutation()

  // Cliente escolhido para excluir. Enquanto for null, o diálogo de confirmação fica fechado.
  const [customerToDelete, setCustomerToDelete] = useState<Customer | null>(null)

  // As ações usam useCallback para continuarem sendo "a mesma função" entre renderizações.
  // Assim, componentes e listas que as recebem (ex.: colunas da tabela) não são recriados à toa.
  const goToCreate = useCallback(() => navigate('/customers/new'), [navigate])
  const goToEdit = useCallback((customer: Customer) => navigate(`/customers/${customer.id}/edit`), [navigate])
  const cancelDelete = useCallback(() => setCustomerToDelete(null), [])

  /** Exclui o cliente escolhido e avisa o resultado. */
  const confirmDelete = useCallback(async () => {
    if (!customerToDelete) return
    try {
      await deleteCustomerRequest(customerToDelete.id).unwrap()
      toast.success('Cliente excluído com sucesso')
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setCustomerToDelete(null)
    }
  }, [customerToDelete, deleteCustomerRequest])

  return {
    // dados
    customers: query.data?.items ?? noCustomers,
    pageCount: query.data?.totalPages ?? 0,
    customerToDelete,
    // estados
    // isLoading: primeira carga (mostra skeleton). isRefreshing: recarga com dados já na tela (mantém os dados).
    isLoading: query.isLoading,
    isRefreshing: query.isFetching && !query.isLoading,
    isEmpty: !query.isFetching && query.data?.items.length === 0,
    hasError: query.isError,
    isDeleting: deleteState.isLoading,
    // tabela (paginação, busca, ordenação ligadas à URL)
    table,
    // ações
    retry: query.refetch,
    goToCreate,
    goToEdit,
    askDelete: setCustomerToDelete, // funções "set" do useState já são estáveis
    cancelDelete,
    confirmDelete,
  }
}
