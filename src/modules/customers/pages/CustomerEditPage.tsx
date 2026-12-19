/**
 * Página de edição de cliente. O id vem do endereço: /customers/:id/edit
 */
import { useParams } from 'react-router'
import { ErrorState } from '@/shared/components/ErrorState'
import { PageHeader } from '@/shared/components/PageHeader'
import { FormSkeleton } from '@/shared/components/skeletons'
import { UnsavedChangesDialog } from '@/shared/components/UnsavedChangesDialog'
import { CustomerForm } from '../components/CustomerForm'
import { useCustomerForm } from '../hooks/useCustomerForm'

/** Tela de edição de um cliente existente. */
export function CustomerEditPage() {
  const { id } = useParams()
  const customerForm = useCustomerForm(id)

  return (
    <>
      <PageHeader title="Editar cliente" description="Altere os dados e salve." />
      {customerForm.isLoading && <FormSkeleton fields={5} />}
      {customerForm.hasError && <ErrorState title="Não foi possível carregar o cliente" onRetry={customerForm.retry} />}
      {!customerForm.isLoading && !customerForm.hasError && (
        <CustomerForm
          form={customerForm.form}
          onSubmit={customerForm.submit}
          onCancel={customerForm.cancel}
          isSaving={customerForm.isSaving}
          submitLabel="Salvar alterações"
        />
      )}
      <UnsavedChangesDialog {...customerForm.unsavedChanges} />
    </>
  )
}
