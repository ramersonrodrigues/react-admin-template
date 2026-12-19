/**
 * Página de cadastro de cliente.
 */
import { PageHeader } from '@/shared/components/PageHeader'
import { UnsavedChangesDialog } from '@/shared/components/UnsavedChangesDialog'
import { CustomerForm } from '../components/CustomerForm'
import { useCustomerForm } from '../hooks/useCustomerForm'

/** Tela de novo cliente. */
export function CustomerCreatePage() {
  const customerForm = useCustomerForm()

  return (
    <>
      <PageHeader title="Novo cliente" description="Preencha os dados do cliente." />
      <CustomerForm
        form={customerForm.form}
        onSubmit={customerForm.submit}
        onCancel={customerForm.cancel}
        isSaving={customerForm.isSaving}
        submitLabel="Salvar"
      />
      <UnsavedChangesDialog {...customerForm.unsavedChanges} />
    </>
  )
}
