/**
 * Hook que atualiza o título da aba do navegador conforme a página aberta.
 * Usa o "handle.title" da rota mais específica. Ex.: "Clientes · Admin Template".
 */
import { useEffect } from 'react'
import { useMatches } from 'react-router'
import { appConfig } from '@/shared/config/app'
import type { RouteHandle } from '@/shared/types'

/** Mantém o título da aba sincronizado com a rota atual. */
export function useDocumentTitle() {
  const matches = useMatches()

  // Pega o título da última rota (a mais específica) que tiver um.
  const title = [...matches].reverse().find((match) => (match.handle as RouteHandle | undefined)?.title)?.handle as
    | RouteHandle
    | undefined

  useEffect(() => {
    document.title = title?.title ? `${title.title} · ${appConfig.name}` : appConfig.name
  }, [title])
}
