/**
 * Página de listagem de clientes.
 * Junta o hook (regras) com os componentes (visual). Não tem lógica própria.
 */
import { useMemo } from 'react'
import { ConfirmDialog } from '@/shared/components/ConfirmDialog'
import { DataTable } from '@/shared/components/data-table'
import { PageHeader } from '@/shared/components/PageHeader'
import { Button } from '@/shared/components/ui/button'
import { Can } from '@/shared/session'
import { AddIcon } from '@/shared/theme/icons'
import { CustomerCard } from '../components/CustomerCard'
import { getCustomerColumns } from '../components/customerColumns'
import { useCustomerList } from '../hooks/useCustomerList'
import { customerPermissions } from '../permissions'

/** Tela com a lista de clientes. */
export function CustomersListPage() {
  const list = useCustomerList()
  const { goToEdit, askDelete } = list

  // As colunas só são recriadas se as ações mudarem (e elas são estáveis — ver o hook).
  const columns = useMemo(() => getCustomerColumns({ onEdit: goToEdit, onDelete: askDelete }), [goToEdit, askDelete])

  return (
    <>
      <PageHeader
        title="Clientes"
        description="Gerencie os clientes cadastrados."
        actions={
          <Can permission={customerPermissions.create}>
            <Button className="w-full sm:w-auto" onClick={list.goToCreate}>
              <AddIcon /> Novo cliente
            </Button>
          </Can>
        }
      />

      <DataTable
        columns={columns}
        data={list.customers}
        getRowId={(customer) => customer.id}
        pageCount={list.pageCount}
        isLoading={list.isLoading}
        isRefreshing={list.isRefreshing}
        isEmpty={list.isEmpty}
        hasError={list.hasError}
        onRetry={list.retry}
        emptyTitle="Nenhum cliente cadastrado"
        emptyDescription="Cadastre o primeiro cliente para vê-lo aqui."
        searchPlaceholder="Buscar por nome ou e-mail"
        {...list.table.state}
        {...list.table.handlers}
        // No celular, cada linha vira um cartão.
        renderMobileItem={(customer) => <CustomerCard customer={customer} onEdit={goToEdit} onDelete={askDelete} />}
      />

      <ConfirmDialog
        open={list.customerToDelete !== null}
        onCancel={list.cancelDelete}
        onConfirm={list.confirmDelete}
        isLoading={list.isDeleting}
        title="Excluir cliente?"
        description={`"${list.customerToDelete?.name ?? ''}" será excluído permanentemente.`}
        confirmLabel="Excluir"
        destructive
      />
    </>
  )
}
