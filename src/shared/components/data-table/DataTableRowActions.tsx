/**
 * Menu "⋯" de ações de uma linha da tabela (ou de um cartão no celular): Editar e Excluir.
 * Cada ação só aparece se o usuário tiver a permissão correspondente.
 */
import { Button } from '@/shared/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu'
import { useHasPermission } from '@/shared/session'
import { DeleteIcon, EditIcon, MoreActionsIcon } from '@/shared/theme/icons'

interface DataTableRowActionsProps {
  /** Nome do item, usado no texto lido por leitores de tela (ex.: "Ações de Ana Souza"). */
  itemLabel: string
  onEdit?: () => void
  onDelete?: () => void
  editPermission?: string
  deletePermission?: string
}

/** Botão com menu de ações da linha. Some se o usuário não puder nenhuma ação. */
export function DataTableRowActions({ itemLabel, onEdit, onDelete, editPermission, deletePermission }: DataTableRowActionsProps) {
  const canEdit = useHasPermission(editPermission) && Boolean(onEdit)
  const canDelete = useHasPermission(deletePermission) && Boolean(onDelete)

  if (!canEdit && !canDelete) return null

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={`Ações de ${itemLabel}`}>
          <MoreActionsIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {canEdit && (
          <DropdownMenuItem onSelect={onEdit}>
            <EditIcon /> Editar
          </DropdownMenuItem>
        )}
        {canDelete && (
          <DropdownMenuItem variant="destructive" onSelect={onDelete}>
            <DeleteIcon /> Excluir
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
