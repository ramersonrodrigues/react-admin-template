/**
 * Barra fina no topo da tela que aparece enquanto uma página nova está sendo baixada.
 * Assim a pessoa sabe que o clique funcionou, mesmo em internet lenta.
 */
import { useNavigation } from 'react-router'

/** Barra de progresso da navegação. */
export function NavigationProgress() {
  const navigation = useNavigation()
  if (navigation.state !== 'loading') return null

  return (
    <div role="progressbar" aria-label="Carregando página" className="fixed inset-x-0 top-0 z-50 h-1 overflow-hidden bg-primary/20">
      <div className="h-full w-full bg-primary motion-safe:animate-pulse" />
    </div>
  )
}
