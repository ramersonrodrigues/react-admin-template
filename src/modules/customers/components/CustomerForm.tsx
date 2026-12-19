/**
 * Formulário de cliente. Só desenha os campos:
 * quem usa este componente decide o que acontece ao salvar (ver useCustomerForm).
 */
import type { UseFormReturn } from 'react-hook-form'
import { FormDateInput, FormInput, FormSelect } from '@/shared/components/form'
import { Button } from '@/shared/components/ui/button'
import { FieldGroup } from '@/shared/components/ui/field'
import { SpinnerIcon } from '@/shared/theme/icons'
import type { CustomerFormValues } from '../schemas/customerSchema'

interface CustomerFormProps {
  form: UseFormReturn<CustomerFormValues>
  onSubmit: () => void
  onCancel: () => void
  isSaving: boolean
  submitLabel: string
}

/** Campos do cliente em uma coluna no celular e duas colunas em telas maiores. */
export function CustomerForm({ form, onSubmit, onCancel, isSaving, submitLabel }: CustomerFormProps) {
  return (
    <form onSubmit={onSubmit} className="max-w-3xl space-y-6" noValidate>
      <FieldGroup className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <FormInput control={form.control} name="name" label="Nome" autoComplete="off" className="md:col-span-2" />
        <FormInput control={form.control} name="email" label="E-mail" type="email" inputMode="email" autoComplete="off" />
        <FormInput control={form.control} name="phone" label="Telefone" type="tel" inputMode="tel" autoComplete="off" />
        <FormDateInput control={form.control} name="birthDate" label="Data de nascimento" />
        <FormSelect
          control={form.control}
          name="status"
          label="Situação"
          options={[
            { value: 'active', label: 'Ativo' },
            { value: 'inactive', label: 'Inativo' },
          ]}
        />
      </FieldGroup>

      {/* No celular os botões ocupam a largura toda; em telas maiores ficam lado a lado. */}
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button type="button" variant="outline" className="w-full sm:w-auto" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" className="w-full sm:w-auto" disabled={isSaving}>
          {isSaving && <SpinnerIcon className="animate-spin" />}
          {isSaving ? 'Salvando…' : submitLabel}
        </Button>
      </div>
    </form>
  )
}
