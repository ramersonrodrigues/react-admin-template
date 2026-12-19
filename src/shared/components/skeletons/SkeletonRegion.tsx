/**
 * Contêiner de skeletons: avisa leitores de tela que o conteúdo está carregando.
 * Todos os skeletons do app usam este contêiner.
 */
import type { ReactNode } from 'react'

interface SkeletonRegionProps {
  children: ReactNode
  className?: string
  /** Texto lido por leitores de tela (padrão: "Carregando…"). */
  label?: string
}

/** Envolve os skeletons com aria-busy e um texto escondido para leitores de tela. */
export function SkeletonRegion({ children, className, label = 'Carregando…' }: SkeletonRegionProps) {
  return (
    <div aria-busy="true" aria-live="polite" className={className}>
      <span className="sr-only">{label}</span>
      <div aria-hidden="true" className="contents">
        {children}
      </div>
    </div>
  )
}
