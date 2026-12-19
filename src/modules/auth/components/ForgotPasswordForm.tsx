/**
 * Formulário de "esqueci minha senha": só o campo de e-mail.
 */
import type { UseFormReturn } from 'react-hook-form'
import { Link } from 'react-router'
import { FormInput } from '@/shared/components/form'
import { Button } from '@/shared/components/ui/button'
import { SpinnerIcon } from '@/shared/theme/icons'
import type { ForgotPasswordFormValues } from '../schemas/authSchemas'

interface ForgotPasswordFormProps {
  form: UseFormReturn<ForgotPasswordFormValues>
  onSubmit: () => void
  isSubmitting: boolean
}

/** Campo de e-mail e botão de enviar o link. */
export function ForgotPasswordForm({ form, onSubmit, isSubmitting }: ForgotPasswordFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <FormInput control={form.control} name="email" label="E-mail" type="email" autoComplete="email" inputMode="email" />
      <div className="space-y-3">
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting && <SpinnerIcon className="animate-spin" />}
          {isSubmitting ? 'Enviando…' : 'Enviar link'}
        </Button>
        <Button asChild variant="link" className="w-full">
          <Link to="/login">Voltar para o login</Link>
        </Button>
      </div>
    </form>
  )
}
