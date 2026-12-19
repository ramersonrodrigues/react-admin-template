/**
 * Layout da área "Minha conta": título + abas (Perfil, Senha, Preferências) + página da aba.
 * É uma rota de layout: a página da aba aparece no lugar do <Outlet />.
 */
import { NavLink, Outlet } from 'react-router'
import { PageHeader } from '@/shared/components/PageHeader'
import { cn } from '@/shared/lib/utils'
import { AccountIcon, PasswordIcon, PreferencesIcon, type AppIcon } from '@/shared/theme/icons'

/** Abas da área "Minha conta". */
const tabs: Array<{ to: string; label: string; icon: AppIcon }> = [
  { to: '/account/profile', label: 'Perfil', icon: AccountIcon },
  { to: '/account/password', label: 'Senha', icon: PasswordIcon },
  { to: '/account/preferences', label: 'Preferências', icon: PreferencesIcon },
]

/** Cabeçalho e abas da conta, com a aba ativa destacada. */
export function AccountLayout() {
  return (
    <>
      <PageHeader title="Minha conta" description="Gerencie seus dados, sua senha e suas preferências." />

      {/* No celular as abas rolam para o lado se não couberem. */}
      <nav aria-label="Seções da conta" className="-mx-4 mb-6 overflow-x-auto border-b px-4 md:mx-0 md:px-0">
        <ul className="flex gap-1">
          {tabs.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  cn(
                    'flex h-11 items-center gap-2 border-b-2 px-3 text-sm font-medium whitespace-nowrap transition-colors',
                    isActive ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground',
                  )
                }
              >
                <Icon className="size-4" />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="max-w-2xl">
        <Outlet />
      </div>
    </>
  )
}
