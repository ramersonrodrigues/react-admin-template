/**
 * Regras do formulário de troca de senha.
 */
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { applyFieldErrors, getApiFieldErrors, getErrorMessage } from '@/shared/lib/errors'
import { useChangePasswordMutation } from '../api/accountApi'
import { toChangePasswordFieldErrors } from '../mappers/profileMapper'
import { changePasswordSchema, type ChangePasswordFormValues } from '../schemas/accountSchemas'

const emptyValues: ChangePasswordFormValues = { currentPassword: '', newPassword: '', confirmPassword: '' }

/** Entrega tudo que a tela de troca de senha precisa. */
export function useChangePasswordForm() {
  const [changePassword] = useChangePasswordMutation()

  const form = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: emptyValues,
  })

  /** Troca a senha e limpa o formulário. */
  async function save(values: ChangePasswordFormValues) {
    try {
      await changePassword(values).unwrap()
      form.reset(emptyValues)
      toast.success('Senha alterada com sucesso')
    } catch (error) {
      // Ex.: "senha atual incorreta" aparece embaixo do campo de senha atual.
      const apiFieldErrors = getApiFieldErrors(error)
      const showedOnFields = apiFieldErrors !== null && applyFieldErrors(form.setError, toChangePasswordFieldErrors(apiFieldErrors))
      if (!showedOnFields) toast.error(getErrorMessage(error))
    }
  }

  return {
    form,
    submit: form.handleSubmit(save),
    isSaving: form.formState.isSubmitting,
  }
}
