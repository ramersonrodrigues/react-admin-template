/**
 * Aba "Perfil" da área Minha conta.
 */
import { ErrorState } from '@/shared/components/ErrorState'
import { FormSkeleton } from '@/shared/components/skeletons'
import { UnsavedChangesDialog } from '@/shared/components/UnsavedChangesDialog'
import { ProfileForm } from '../components/ProfileForm'
import { useProfileForm } from '../hooks/useProfileForm'

/** Tela de edição do perfil. */
export function ProfilePage() {
  const profile = useProfileForm()

  if (profile.isLoading) return <FormSkeleton fields={3} />
  if (profile.hasError) return <ErrorState onRetry={profile.retry} />

  return (
    <>
      <ProfileForm form={profile.form} onSubmit={profile.submit} isSaving={profile.isSaving} />
      <UnsavedChangesDialog {...profile.unsavedChanges} />
    </>
  )
}
