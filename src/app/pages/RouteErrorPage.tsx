/**
 * Tela de erro inesperado. Aparece no lugar de uma tela branca quando algo quebra.
 *
 * Casos tratados:
 * - falha ao baixar uma página depois de um deploy → recarrega sozinha uma vez;
 * - erro de rota (ex.: 404 lançado por uma rota) → mensagem específica;
 * - qualquer outro erro → mensagem amigável (detalhes técnicos só em desenvolvimento).
 */
import { isRouteErrorResponse, Link, useRouteError } from 'react-router'
import { Button } from '@/shared/components/ui/button'
import { env } from '@/shared/config/env'
import { isChunkLoadError, reloadOnceForChunkError } from '@/shared/lib/chunkReload'
import { ErrorIcon, HomeIcon, RetryIcon } from '@/shared/theme/icons'

/** Tela amigável para erros inesperados. */
export function RouteErrorPage() {
  const error = useRouteError()

  // Versão nova publicada: recarregar resolve. Enquanto recarrega, não mostramos nada.
  if (isChunkLoadError(error) && reloadOnceForChunkError()) return null

  const isNotFound = isRouteErrorResponse(error) && error.status === 404
  const title = isNotFound ? 'Página não encontrada' : 'Algo deu errado'
  const message = isNotFound
    ? 'O endereço que você tentou abrir não existe.'
    : 'Ocorreu um erro inesperado. Tente recarregar a página. Se continuar, avise o suporte.'

  return (
    <div role="alert" className="flex min-h-[60svh] flex-col items-center justify-center gap-4 px-4 py-16 text-center">
      <ErrorIcon className="size-12 text-destructive" />
      <div className="space-y-1">
        <h1 className="font-heading text-2xl font-semibold">{title}</h1>
        <p className="max-w-md text-sm text-muted-foreground">{message}</p>
      </div>
      <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
        <Button variant="outline" onClick={() => window.location.reload()}>
          <RetryIcon /> Recarregar
        </Button>
        <Button asChild>
          <Link to="/dashboard">
            <HomeIcon /> Ir para o início
          </Link>
        </Button>
      </div>
      {/* Detalhes técnicos ajudam a corrigir, mas só aparecem em desenvolvimento. */}
      {env.isDevelopment && error instanceof Error && (
        <pre className="max-w-full overflow-auto rounded-lg bg-muted p-3 text-left text-xs">{error.stack ?? error.message}</pre>
      )}
    </div>
  )
}
