/**
 * Mensagem de "Acesso negado", mostrada quando o usuário abre uma página sem ter permissão.
 */
import { Link } from 'react-router'
import { Button } from '@/shared/components/ui/button'
import { AccessDeniedIcon, HomeIcon } from '@/shared/theme/icons'

/** Bloco de acesso negado com botão para voltar ao início. */
export function AccessDenied() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
      <AccessDeniedIcon className="size-12 text-destructive" />
      <div className="space-y-1">
        <h1 className="font-heading text-xl font-semibold">Acesso negado</h1>
        <p className="text-sm text-muted-foreground">Você não tem permissão para ver esta página.</p>
      </div>
      <Button asChild>
        <Link to="/dashboard">
          <HomeIcon /> Voltar ao início
        </Link>
      </Button>
    </div>
  )
}
