/**
 * Componente raiz: junta os provedores globais com as rotas.
 */
import { RouterProvider } from 'react-router'
import { Providers } from './providers'
import { router } from './router'

/** O app inteiro. */
export function App() {
  return (
    <Providers>
      <RouterProvider router={router} />
    </Providers>
  )
}
