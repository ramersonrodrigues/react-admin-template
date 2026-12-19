/**
 * Regras da tela de login: monta o formulário, faz o login e guarda a sessão.
 * Com a sessão guardada, o PublicOnlyRoute leva a pessoa para a página que ela tentou abrir antes.
 */
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { getErrorMessage } from '@/shared/lib/errors'
import { selectSessionEndReason, setSession } from '@/shared/session'
import { useLoginMutation } from '../api/authApi'
import { loginSchema, type LoginFormValues } from '../schemas/authSchemas'

/** Entrega tudo que a tela de login precisa. */
export function useLogin() {
  const dispatch = useAppDispatch()
  const endReason = useAppSelector(selectSessionEndReason)
  const [login] = useLoginMutation()
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  /** Faz o login e guarda a sessão. */
  async function signIn(values: LoginFormValues) {
    setErrorMessage(null)
    try {
      const auth = await login(values).unwrap()
      // Ao guardar a sessão, o PublicOnlyRoute redireciona automaticamente.
      dispatch(setSession(auth))
    } catch (error) {
      setErrorMessage(getErrorMessage(error))
    }
  }

  return {
    form,
    submit: form.handleSubmit(signIn),
    isSubmitting: form.formState.isSubmitting,
    errorMessage,
    // Aviso mostrado quando a pessoa caiu no login porque a sessão expirou.
    sessionExpired: endReason === 'expired',
  }
}
