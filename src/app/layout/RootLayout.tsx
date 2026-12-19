/**
 * Layout raiz: envolve todas as páginas (públicas e do painel).
 * Cuida do título da aba, da barra de progresso e de voltar a rolagem ao topo ao trocar de página.
 */
import { Outlet, ScrollRestoration } from 'react-router'
import { NavigationProgress } from './NavigationProgress'
import { useDocumentTitle } from './useDocumentTitle'

/** Estrutura comum a todas as rotas. */
export function RootLayout() {
  useDocumentTitle()

  return (
    <>
      <NavigationProgress />
      <Outlet />
      <ScrollRestoration />
    </>
  )
}
