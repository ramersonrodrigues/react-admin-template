/**
 * Página "Esqueci minha senha".
 * Depois de enviar, troca o formulário por uma mensagem de "confira seu e-mail".
 */
import { Link } from 'react-router'
import { Button } from '@/shared/components/ui/button'
import { EmailIcon } from '@/shared/theme/icons'
import { ForgotPasswordForm } from '../components/ForgotPasswordForm'
import { useForgotPassword } from '../hooks/useForgotPassword'

/** Tela para pedir o link de redefinição de senha. */
export function ForgotPasswordPage() {
  const forgotPassword = useForgotPassword()

  if (forgotPassword.sentTo) {
    return (
      <div className="space-y-4 text-center">
        <EmailIcon className="mx-auto size-10 text-primary" />
        <h1 className="font-heading text-2xl font-semibold tracking-tight">Confira seu e-mail</h1>
        <p className="text-sm text-muted-foreground">
          Se existir uma conta com <strong>{forgotPassword.sentTo}</strong>, você receberá um link para criar uma nova senha.
        </p>
        <Button asChild variant="outline" className="w-full">
          <Link to="/login">Voltar para o login</Link>
        </Button>
      </div>
    )
  }

  return (
    <>
      <div className="mb-6 space-y-1 text-center">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">Esqueci minha senha</h1>
        <p className="text-sm text-muted-foreground">Informe seu e-mail para receber um link de redefinição.</p>
      </div>
      <ForgotPasswordForm form={forgotPassword.form} onSubmit={forgotPassword.submit} isSubmitting={forgotPassword.isSubmitting} />
    </>
  )
}
