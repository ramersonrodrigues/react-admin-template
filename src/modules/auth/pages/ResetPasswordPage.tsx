/**
 * Página de nova senha (aberta pelo link recebido por e-mail).
 */
import { Link } from 'react-router'
import { Button } from '@/shared/components/ui/button'
import { ResetPasswordForm } from '../components/ResetPasswordForm'
import { useResetPassword } from '../hooks/useResetPassword'

/** Tela para definir uma nova senha. */
export function ResetPasswordPage() {
  const resetPassword = useResetPassword()

  if (!resetPassword.hasToken) {
    return (
      <div className="space-y-4 text-center">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">Link inválido</h1>
        <p className="text-sm text-muted-foreground">Este link está incompleto ou expirou. Peça um novo link.</p>
        <Button asChild className="w-full">
          <Link to="/forgot-password">Pedir novo link</Link>
        </Button>
      </div>
    )
  }

  return (
    <>
      <div className="mb-6 space-y-1 text-center">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">Nova senha</h1>
        <p className="text-sm text-muted-foreground">Crie uma nova senha para sua conta.</p>
      </div>
      <ResetPasswordForm form={resetPassword.form} onSubmit={resetPassword.submit} isSubmitting={resetPassword.isSubmitting} />
    </>
  )
}
