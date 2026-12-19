/**
 * Mensagem para quando não há nada para mostrar (ex.: lista vazia ou busca sem resultado).
 */
import type { ReactNode } from 'react'
import { EmptyIcon, type AppIcon } from '@/shared/theme/icons'

interface EmptyStateProps {
  title: string
  description?: string
  /** Ícone ilustrativo (padrão: caixa vazia). */
  icon?: AppIcon
  /** Ação sugerida (ex.: botão "Cadastrar o primeiro cliente"). */
  action?: ReactNode
}

/** Bloco centralizado com ícone, título, descrição e ação opcional. */
export function EmptyState({ title, description, icon: Icon = EmptyIcon, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed px-4 py-12 text-center">
      <Icon className="size-10 text-muted-foreground" />
      <div className="space-y-1">
        <p className="font-medium">{title}</p>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      {action}
    </div>
  )
}
