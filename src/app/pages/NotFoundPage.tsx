/**
 * Página 404: aparece quando o endereço digitado não existe.
 */
import { Link, useNavigate } from 'react-router'
import { Button } from '@/shared/components/ui/button'
import { BackIcon, HomeIcon, NotFoundIcon } from '@/shared/theme/icons'

/** Mensagem de página não encontrada com caminhos para sair dela. */
export function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
      <NotFoundIcon className="size-12 text-muted-foreground" />
      <div className="space-y-1">
        <p className="text-sm font-medium text-muted-foreground">Erro 404</p>
        <h1 className="font-heading text-2xl font-semibold">Página não encontrada</h1>
        <p className="text-sm text-muted-foreground">O endereço que você tentou abrir não existe ou foi removido.</p>
      </div>
      <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
        <Button variant="outline" onClick={() => navigate(-1)}>
          <BackIcon /> Voltar
        </Button>
        <Button asChild>
          <Link to="/dashboard">
            <HomeIcon /> Ir para o início
          </Link>
        </Button>
      </div>
    </div>
  )
}
