/**
 * Layout das páginas públicas (login, esqueci a senha).
 * No celular o conteúdo ocupa a tela toda; em telas maiores fica num cartão centralizado.
 */
import { Outlet } from 'react-router'
import { appConfig } from '@/shared/config/app'
import { ThemeToggle } from './ThemeToggle'

/** Estrutura das telas de autenticação. */
export function AuthLayout() {
  return (
    <div className="flex min-h-svh flex-col bg-muted/40">
      <header className="flex items-center justify-between p-4">
        <span className="font-heading font-semibold">{appConfig.name}</span>
        <ThemeToggle />
      </header>
      <main className="flex flex-1 items-start justify-center px-4 pb-10 sm:items-center">
        <div className="w-full max-w-sm rounded-xl bg-background p-6 sm:border sm:p-8 sm:shadow-sm">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
