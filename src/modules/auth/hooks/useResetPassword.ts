/**
 * Regras da tela de nova senha. O código (token) vem no link enviado por e-mail:
 * /reset-password?token=...
 */
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate, useSearchParams } from 'react-router'
import { toast } from 'sonner'
import { getErrorMessage } from '@/shared/lib/errors'
import { useResetPasswordMutation } from '../api/authApi'
import { resetPasswordSchema, type ResetPasswordFormValues } from '../schemas/authSchemas'

/** Entrega tudo que a tela de nova senha precisa. */
export function useResetPassword() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') ?? ''
  const [resetPassword] = useResetPasswordMutation()

  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  })

  /** Salva a nova senha e volta para o login. */
  async function save(values: ResetPasswordFormValues) {
    try {
      await resetPassword({ token, password: values.password }).unwrap()
      toast.success('Senha alterada. Entre com a nova senha.')
      navigate('/login', { replace: true })
    } catch (error) {
      toast.error(getErrorMessage(error))
    }
  }

  return {
    form,
    submit: form.handleSubmit(save),
    isSubmitting: form.formState.isSubmitting,
    // Sem o código, o link está incompleto: mostramos um aviso em vez do formulário.
    hasToken: token !== '',
  }
}
