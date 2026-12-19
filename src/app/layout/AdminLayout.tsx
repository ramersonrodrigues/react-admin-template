/**
 * Layout do painel (área logada): menu lateral + cabeçalho + conteúdo da página.
 * As permissões de cada página são conferidas aqui pelo RequirePermission.
 */
import { RequirePermission } from '@/modules/auth'
import { SidebarInset, SidebarProvider } from '@/shared/components/ui/sidebar'
import { AppHeader } from './AppHeader'
import { AppSidebar } from './AppSidebar'

/** Estrutura das páginas do painel. */
export function AdminLayout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main id="conteudo" className="flex-1 p-4 md:p-6">
          {/* Mostra a página atual (ou "Acesso negado" se faltar permissão). */}
          <RequirePermission />
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
