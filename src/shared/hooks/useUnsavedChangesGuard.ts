/**
 * Hook que avisa antes de sair de uma página com alterações não salvas.
 *
 * Cobre dois casos:
 * - navegar para outra página do app (usa o useBlocker do React Router);
 * - fechar ou recarregar a aba do navegador (evento "beforeunload").
 */
import { useEffect } from 'react'
import { useBlocker } from 'react-router'

/**
 * @param shouldBlock função que responde "tem alteração não salva agora?". Ela é chamada no
 *   momento em que a pessoa tenta sair, então sempre usa a informação mais recente.
 * @returns isOpen (mostrar o aviso), stay (ficar na página) e leave (sair mesmo assim).
 */
export function useUnsavedChangesGuard(shouldBlock: () => boolean) {
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) => currentLocation.pathname !== nextLocation.pathname && shouldBlock(),
  )

  // Aviso do próprio navegador ao fechar ou recarregar a aba.
  useEffect(() => {
    function handleBeforeUnload(event: BeforeUnloadEvent) {
      if (shouldBlock()) event.preventDefault()
    }
    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [shouldBlock])

  return {
    isOpen: blocker.state === 'blocked',
    stay: () => blocker.reset?.(),
    leave: () => blocker.proceed?.(),
  }
}
