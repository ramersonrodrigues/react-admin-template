/**
 * Formulário de troca de senha. Só desenha os campos: salvar fica no hook useChangePasswordForm.
 */
import type { UseFormReturn } from 'react-hook-form'
import { FormInput } from '@/shared/components/form'
import { Button } from '@/shared/components/ui/button'
import { FieldGroup } from '@/shared/components/ui/field'
import { SpinnerIcon } from '@/shared/theme/icons'
import type { ChangePasswordFormValues } from '../schemas/accountSchemas'

interface ChangePasswordFormProps {
  form: UseFormReturn<ChangePasswordFormValues>
  onSubmit: () => void
  isSaving: boolean
}

/** Campos de senha atual, nova senha e confirmação. */
export function ChangePasswordForm({ form, onSubmit, isSaving }: ChangePasswordFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <FieldGroup>
        <FormInput control={form.control} name="currentPassword" label="Senha atual" type="password" autoComplete="current-password" />
        <FormInput
          control={form.control}
          name="newPassword"
          label="Nova senha"
          type="password"
          autoComplete="new-password"
          description="Pelo menos 8 caracteres."
        />
        <FormInput control={form.control} name="confirmPassword" label="Repita a nova senha" type="password" autoComplete="new-password" />
      </FieldGroup>
      <div className="flex justify-end">
        <Button type="submit" className="w-full sm:w-auto" disabled={isSaving}>
          {isSaving && <SpinnerIcon className="animate-spin" />}
          {isSaving ? 'Salvando…' : 'Alterar senha'}
        </Button>
      </div>
    </form>
  )
}
