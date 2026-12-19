/**
 * Mensagem de erro no lugar do conteúdo que não pôde ser carregado,
 * com um botão para tentar de novo.
 */
import { Button } from '@/shared/components/ui/button'
import { ErrorIcon, RetryIcon } from '@/shared/theme/icons'

interface ErrorStateProps {
  title?: string
  message?: string
  /** Chamado ao clicar em "Tentar novamente". Sem ele, o botão não aparece. */
  onRetry?: () => void
}

/** Bloco de erro com mensagem amigável e botão de tentar novamente. */
export function ErrorState({
  title = 'Não foi possível carregar os dados',
  message = 'Verifique sua conexão e tente novamente.',
  onRetry,
}: ErrorStateProps) {
  return (
    <div role="alert" className="flex flex-col items-center justify-center gap-3 rounded-lg border px-4 py-12 text-center">
      <ErrorIcon className="size-10 text-destructive" />
      <div className="space-y-1">
        <p className="font-medium">{title}</p>
        <p className="text-sm text-muted-foreground">{message}</p>
      </div>
      {onRetry && (
        <Button variant="outline" onClick={onRetry}>
          <RetryIcon /> Tentar novamente
        </Button>
      )}
    </div>
  )
}
