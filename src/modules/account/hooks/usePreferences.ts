/**
 * Regras das preferências da conta: por enquanto, o tema (claro, escuro ou do sistema).
 * O tema é guardado pelo ThemeProvider (shared/theme) e aplicado no app inteiro na hora.
 */
import type { Theme } from '@/shared/theme/themeContext'
import { useTheme } from '@/shared/theme/useTheme'

/** Opções de tema disponíveis. */
export type ThemeOption = Theme

/** Entrega o tema atual e a função para trocá-lo. */
export function usePreferences() {
  const { theme, setTheme } = useTheme()

  return {
    theme,
    changeTheme: (option: ThemeOption) => setTheme(option),
  }
}
