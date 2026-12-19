/**
 * Hook para ler e trocar o tema (claro, escuro ou do sistema).
 */
import { useContext } from 'react'
import { ThemeContext, type ThemeContextValue } from './themeContext'

/** Devolve o tema atual e a função para trocá-lo. */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme precisa estar dentro do <ThemeProvider>.')
  return context
}
