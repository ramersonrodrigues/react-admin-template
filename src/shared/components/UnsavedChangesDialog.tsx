/**
 * Aviso de "alterações não salvas", mostrado quando a pessoa tenta sair de um formulário
 * alterado. Recebe o que o hook useUnsavedChangesGuard devolve.
 */
import { ConfirmDialog } from './ConfirmDialog'

interface UnsavedChangesDialogProps {
  isOpen: boolean
  /** Ficar na página (continuar editando). */
  stay: () => void
  /** Sair mesmo assim, perdendo as alterações. */
  leave: () => void
}

/** Pergunta se a pessoa quer sair sem salvar. */
export function UnsavedChangesDialog({ isOpen, stay, leave }: UnsavedChangesDialogProps) {
  return (
    <ConfirmDialog
      open={isOpen}
      title="Sair sem salvar?"
      description="As alterações feitas neste formulário serão perdidas."
      confirmLabel="Sair sem salvar"
      cancelLabel="Continuar editando"
      destructive
      onConfirm={leave}
      onCancel={stay}
    />
  )
}
