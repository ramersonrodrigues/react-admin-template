/**
 * Formulário de login. Só desenha os campos: o que acontece ao entrar fica no hook useLogin.
 */
import type { UseFormReturn } from 'react-hook-form'
import { Link } from 'react-router'
import { FormInput } from '@/shared/components/form'
import { Button } from '@/shared/components/ui/button'
import { FieldGroup } from '@/shared/components/ui/field'
import { LoginIcon, SpinnerIcon } from '@/shared/theme/icons'
import type { LoginFormValues } from '../schemas/authSchemas'

interface LoginFormProps {
  form: UseFormReturn<LoginFormValues>
  onSubmit: () => void
  isSubmitting: boolean
  /** Mensagem de erro geral (ex.: "E-mail ou senha inválidos"). */
  errorMessage: string | null
}

/** Campos de e-mail e senha com o botão "Entrar". */
export function LoginForm({ form, onSubmit, isSubmitting, errorMessage }: LoginFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <FieldGroup>
        <FormInput control={form.control} name="email" label="E-mail" type="email" autoComplete="email" inputMode="email" />
        <FormInput control={form.control} name="password" label="Senha" type="password" autoComplete="current-password" />
      </FieldGroup>

      {errorMessage && (
        <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {errorMessage}
        </p>
      )}

      <div className="space-y-3">
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? <SpinnerIcon className="animate-spin" /> : <LoginIcon />}
          {isSubmitting ? 'Entrando…' : 'Entrar'}
        </Button>
        <Button asChild variant="link" className="w-full">
          <Link to="/forgot-password">Esqueci minha senha</Link>
        </Button>
      </div>
    </form>
  )
}
