/**
 * Menu lateral do painel.
 * No celular vira uma gaveta que abre pelo botão do cabeçalho e fecha ao escolher um item.
 */
import { NavLink, useLocation } from 'react-router'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from '@/shared/components/ui/sidebar'
import { appConfig } from '@/shared/config/app'
import { useNavItems } from './useNavItems'

/** Menu lateral com os itens dos módulos. */
export function AppSidebar() {
  const items = useNavItems()
  const location = useLocation()
  const { setOpenMobile } = useSidebar()

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <div className="flex h-10 items-center gap-2 px-2">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
            {appConfig.name.charAt(0)}
          </span>
          <span className="truncate font-heading font-semibold group-data-[collapsible=icon]:hidden">{appConfig.name}</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map(({ to, title, icon: Icon }) => (
                <SidebarMenuItem key={to}>
                  <SidebarMenuButton asChild isActive={location.pathname.startsWith(to)} tooltip={title} size="lg">
                    {/* No celular, fecha a gaveta depois de escolher um item. */}
                    <NavLink to={to} onClick={() => setOpenMobile(false)}>
                      <Icon />
                      <span>{title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
