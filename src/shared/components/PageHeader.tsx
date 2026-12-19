/**
 * Cabeçalho padrão de toda página: título (o único <h1> da página), descrição e ações.
 * No celular, as ações ficam embaixo do título ocupando a largura toda.
 */
import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  description?: string
  /** Botões de ação da página (ex.: "Novo cliente"). */
  actions?: ReactNode
}

/** Mostra o título da página com descrição e ações opcionais. */
export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="space-y-1">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">{title}</h1>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex flex-col gap-2 sm:flex-row sm:items-center">{actions}</div>}
    </header>
  )
}
