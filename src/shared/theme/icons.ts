/**
 * Registro de ícones do app.
 *
 * Todos os ícones do app são importados DAQUI, nunca direto da biblioteca (lucide-react).
 * Cada ícone tem um nome que diz o que ele SIGNIFICA (ex.: DeleteIcon), e não como ele é
 * (ex.: Trash2). Assim, para trocar um ícone — ou até a biblioteca inteira — basta mudar
 * este arquivo.
 */
import type { ComponentType } from 'react'

/** Formato de um ícone no app: um componente que aceita className. Não depende da biblioteca. */
export type AppIcon = ComponentType<{ className?: string }>

export {
  // Navegação e estrutura
  LayoutDashboard as DashboardIcon,
  Users as CustomersIcon,
  UserCircle as AccountIcon,
  Menu as MenuIcon,
  Home as HomeIcon,
  ChevronLeft as BackIcon,
  ChevronRight as NextIcon,
  ChevronsLeft as FirstPageIcon,
  ChevronsRight as LastPageIcon,
  ArrowUpDown as SortIcon,
  ArrowUp as SortAscIcon,
  ArrowDown as SortDescIcon,

  // Ações
  Plus as AddIcon,
  Pencil as EditIcon,
  Trash2 as DeleteIcon,
  Search as SearchIcon,
  X as CloseIcon,
  MoreHorizontal as MoreActionsIcon,
  RefreshCw as RetryIcon,
  LogOut as LogoutIcon,
  LogIn as LoginIcon,
  Save as SaveIcon,

  // Conta e segurança
  KeyRound as PasswordIcon,
  Settings as PreferencesIcon,
  ShieldX as AccessDeniedIcon,
  Mail as EmailIcon,

  // Tema
  Sun as ThemeLightIcon,
  Moon as ThemeDarkIcon,
  Monitor as ThemeSystemIcon,

  // Estados e indicadores
  Loader2 as SpinnerIcon,
  AlertTriangle as ErrorIcon,
  Inbox as EmptyIcon,
  SearchX as NotFoundIcon,
  TrendingUp as TrendUpIcon,
  TrendingDown as TrendDownIcon,
  DollarSign as RevenueIcon,
  ShoppingCart as OrdersIcon,
  UserPlus as NewCustomersIcon,
  Activity as ActivityIcon,
} from 'lucide-react'
