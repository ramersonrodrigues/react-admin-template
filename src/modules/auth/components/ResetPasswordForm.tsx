/**
 * Formulário de nova senha: senha e confirmação.
 */
import type { UseFormReturn } from 'react-hook-form'
import { FormInput } from '@/shared/components/form'
import { Button } from '@/shared/components/ui/button'
import { FieldGroup } from '@/shared/components/ui/field'
import { SpinnerIcon } from '@/shared/theme/icons'
import type { ResetPasswordFormValues } from '../schemas/authSchemas'

interface ResetPasswordFormProps {
  form: UseFormReturn<ResetPasswordFormValues>
  onSubmit: () => void
  isSubmitting: boolean
}

/** Campos de nova senha e confirmação. */
export function ResetPasswordForm({ form, onSubmit, isSubmitting }: ResetPasswordFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <FieldGroup>
        <FormInput
          control={form.control}
          name="password"
          label="Nova senha"
          type="password"
          autoComplete="new-password"
          description="Pelo menos 8 caracteres."
        />
        <FormInput control={form.control} name="confirmPassword" label="Repita a nova senha" type="password" autoComplete="new-password" />
      </FieldGroup>
      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting && <SpinnerIcon className="animate-spin" />}
        {isSubmitting ? 'Salvando…' : 'Salvar nova senha'}
      </Button>
    </form>
  )
}
