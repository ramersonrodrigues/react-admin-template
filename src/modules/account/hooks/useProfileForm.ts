/**
 * Regras do formulário de perfil: carrega os dados, salva, mostra erros e atualiza o nome
 * do usuário no cabeçalho (sessão) depois de salvar.
 */
import { zodResolver } from '@hookform/resolvers/zod'
import { useCallback, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { useUnsavedChangesGuard } from '@/shared/hooks/useUnsavedChangesGuard'
import { applyFieldErrors, getApiFieldErrors, getErrorMessage } from '@/shared/lib/errors'
import { selectCurrentUser, updateSessionUser } from '@/shared/session'
import { useGetProfileQuery, useUpdateProfileMutation } from '../api/accountApi'
import { toProfileFieldErrors, toProfileFormValues, toUpdatedSessionUser } from '../mappers/profileMapper'
import { profileSchema, type ProfileFormValues } from '../schemas/accountSchemas'

/** Entrega tudo que a tela de perfil precisa. */
export function useProfileForm() {
  const dispatch = useAppDispatch()
  const currentUser = useAppSelector(selectCurrentUser)
  const profileQuery = useGetProfileQuery()
  const [updateProfile] = useUpdateProfileMutation()

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: '', email: '', phone: '' },
  })

  // Quando o perfil chega da API, preenchemos o formulário.
  useEffect(() => {
    if (profileQuery.data) form.reset(toProfileFormValues(profileQuery.data))
  }, [profileQuery.data, form])

  // Avisa se a pessoa tentar sair com alterações não salvas.
  const hasUnsavedChanges = useCallback(() => form.formState.isDirty, [form.formState.isDirty])
  const unsavedChanges = useUnsavedChangesGuard(hasUnsavedChanges)

  /** Salva o perfil. */
  async function save(values: ProfileFormValues) {
    try {
      const profile = await updateProfile(values).unwrap()
      // O formulário passa a considerar os dados salvos como "originais" (sem alterações).
      form.reset(toProfileFormValues(profile))
      if (currentUser) dispatch(updateSessionUser(toUpdatedSessionUser(currentUser, profile)))
      toast.success('Perfil atualizado com sucesso')
    } catch (error) {
      const apiFieldErrors = getApiFieldErrors(error)
      const showedOnFields = apiFieldErrors !== null && applyFieldErrors(form.setError, toProfileFieldErrors(apiFieldErrors))
      if (!showedOnFields) toast.error(getErrorMessage(error))
    }
  }

  return {
    form,
    submit: form.handleSubmit(save),
    isLoading: profileQuery.isLoading,
    hasError: profileQuery.isError,
    retry: profileQuery.refetch,
    isSaving: form.formState.isSubmitting,
    unsavedChanges,
  }
}
