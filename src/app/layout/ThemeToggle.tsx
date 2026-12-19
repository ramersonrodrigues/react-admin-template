/**
 * Botão que alterna entre tema claro e escuro.
 */
import { useTheme } from '@/shared/theme/useTheme'
import { Button } from '@/shared/components/ui/button'
import { ThemeDarkIcon, ThemeLightIcon } from '@/shared/theme/icons'

/** Alterna o tema; o ícone mostra para qual tema vai mudar. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'
  const label = isDark ? 'Usar tema claro' : 'Usar tema escuro'

  return (
    <Button variant="ghost" size="icon" onClick={() => setTheme(isDark ? 'light' : 'dark')} aria-label={label} title={label}>
      {isDark ? <ThemeLightIcon /> : <ThemeDarkIcon />}
    </Button>
  )
}
