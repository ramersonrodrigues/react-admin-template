/**
 * Menu do usuário (avatar no cabeçalho): Minha conta, Senha e Sair.
 */
import { Link } from 'react-router'
import { useAppSelector } from '@/app/hooks'
import { useLogout } from '@/modules/auth'
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/components/ui/avatar'
import { Button } from '@/shared/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu'
import { getInitials } from '@/shared/lib/format'
import { selectCurrentUser } from '@/shared/session'
import { AccountIcon, LogoutIcon, PasswordIcon } from '@/shared/theme/icons'

/** Avatar com o menu da conta. */
export function UserMenu() {
  const user = useAppSelector(selectCurrentUser)
  const { logout } = useLogout()

  if (!user) return null

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full">
          {/* Sem aria-label: o nome do botão vem do próprio conteúdo (iniciais visíveis + texto
              escondido), assim leitores de tela e o texto na tela contam a mesma coisa. */}
          <Avatar>
            {user.avatarUrl && <AvatarImage src={user.avatarUrl} alt="" />}
            <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
          </Avatar>
          <span className="sr-only"> — menu da conta de {user.name}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="space-y-0.5">
          <p className="truncate font-medium">{user.name}</p>
          <p className="truncate text-xs font-normal text-muted-foreground">{user.email}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to="/account/profile">
            <AccountIcon /> Minha conta
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link to="/account/password">
            <PasswordIcon /> Alterar senha
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => void logout()}>
          <LogoutIcon /> Sair
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
