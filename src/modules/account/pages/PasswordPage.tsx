/**
 * Aba "Senha" da área Minha conta.
 */
import { ChangePasswordForm } from '../components/ChangePasswordForm'
import { useChangePasswordForm } from '../hooks/useChangePasswordForm'

/** Tela de troca de senha. */
export function PasswordPage() {
  const changePassword = useChangePasswordForm()

  return <ChangePasswordForm form={changePassword.form} onSubmit={changePassword.submit} isSaving={changePassword.isSaving} />
}
