/**
 * Cabeçalho do painel: botão do menu, trilha de navegação, tema e menu do usuário.
 */
import { SidebarTrigger } from '@/shared/components/ui/sidebar'
import { AppBreadcrumb } from './AppBreadcrumb'
import { ThemeToggle } from './ThemeToggle'
import { UserMenu } from './UserMenu'

/** Barra superior do painel. */
export function AppHeader() {
  return (
    <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b bg-background/95 px-2 backdrop-blur md:px-4">
      <SidebarTrigger className="size-11 md:size-8" aria-label="Abrir ou fechar o menu" />
      <div className="min-w-0 flex-1">
        <AppBreadcrumb />
      </div>
      <ThemeToggle />
      <UserMenu />
    </header>
  )
}
