/**
 * "Provedores" que precisam envolver o app inteiro:
 * Redux (estado global), tema claro/escuro, dicas (tooltips) e notificações (toasts).
 */
import type { ReactNode } from 'react'
import { Provider as ReduxProvider } from 'react-redux'
import { Toaster } from '@/shared/components/ui/sonner'
import { TooltipProvider } from '@/shared/components/ui/tooltip'
import { ThemeProvider } from '@/shared/theme/ThemeProvider'
import { store } from './store'

/** Envolve o app com todos os provedores globais. */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ReduxProvider store={store}>
      {/* O tema é aplicado com a classe "dark" no <html>; começa igual ao do sistema. */}
      <ThemeProvider>
        <TooltipProvider>
          {children}
          <Toaster position="top-center" richColors closeButton />
        </TooltipProvider>
      </ThemeProvider>
    </ReduxProvider>
  )
}
