/**
 * Página de login. Junta o hook (regras) com o formulário (visual).
 */
import { useLogin } from '../hooks/useLogin'
import { LoginForm } from '../components/LoginForm'

/** Tela de entrada no sistema. */
export function LoginPage() {
  const login = useLogin()

  return (
    <>
      <div className="mb-6 space-y-1 text-center">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">Entrar</h1>
        <p className="text-sm text-muted-foreground">Use seu e-mail e senha para acessar o painel.</p>
      </div>

      {login.sessionExpired && (
        <p role="status" className="mb-4 rounded-lg bg-warning/15 px-3 py-2 text-sm">
          Sua sessão expirou. Entre novamente para continuar.
        </p>
      )}

      <LoginForm form={login.form} onSubmit={login.submit} isSubmitting={login.isSubmitting} errorMessage={login.errorMessage} />
    </>
  )
}
