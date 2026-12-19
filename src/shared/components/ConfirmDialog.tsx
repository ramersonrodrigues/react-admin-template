/**
 * Diálogo de confirmação ("Tem certeza?"), usado antes de ações importantes como excluir.
 * Só mostra a pergunta: quem usa decide o que acontece ao confirmar ou cancelar.
 */
import type { MouseEvent } from 'react'
import { SpinnerIcon } from '@/shared/theme/icons'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/shared/components/ui/alert-dialog'

interface ConfirmDialogProps {
  open: boolean
  title: string
  description?: string
  confirmLabel?: string
  cancelLabel?: string
  /** Deixa o botão de confirmar com a cor de perigo (para exclusões). */
  destructive?: boolean
  /** Mostra o botão de confirmar carregando (enquanto a ação acontece). */
  isLoading?: boolean
  onConfirm: () => void
  onCancel: () => void
}

/** Pergunta de confirmação com botões "Cancelar" e "Confirmar". */
export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  destructive = false,
  isLoading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  function handleConfirmClick(event: MouseEvent) {
    // Impede o diálogo de fechar sozinho: ele fecha quando a ação terminar (quem usa decide).
    event.preventDefault()
    onConfirm()
  }

  return (
    <AlertDialog open={open} onOpenChange={(isOpen) => !isOpen && !isLoading && onCancel()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          {description && <AlertDialogDescription>{description}</AlertDialogDescription>}
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isLoading}>{cancelLabel}</AlertDialogCancel>
          <AlertDialogAction
            variant={destructive ? 'destructive' : 'default'}
            disabled={isLoading}
            onClick={handleConfirmClick}
          >
            {isLoading && <SpinnerIcon className="animate-spin" />}
            {confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
