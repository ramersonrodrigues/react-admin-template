/**
 * Regras da tela "Esqueci minha senha": pede o envio do link de redefinição por e-mail.
 */
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { getErrorMessage } from '@/shared/lib/errors'
import { useForgotPasswordMutation } from '../api/authApi'
import { forgotPasswordSchema, type ForgotPasswordFormValues } from '../schemas/authSchemas'

/** Entrega tudo que a tela de "esqueci minha senha" precisa. */
export function useForgotPassword() {
  const [requestReset] = useForgotPasswordMutation()
  // Depois de enviar, mostramos a mensagem "confira seu e-mail" no lugar do formulário.
  const [sentTo, setSentTo] = useState<string | null>(null)

  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  })

  /** Envia o pedido de redefinição. */
  async function send(values: ForgotPasswordFormValues) {
    try {
      await requestReset(values).unwrap()
      setSentTo(values.email)
    } catch (error) {
      toast.error(getErrorMessage(error))
    }
  }

  return {
    form,
    submit: form.handleSubmit(send),
    isSubmitting: form.formState.isSubmitting,
    sentTo,
  }
}
