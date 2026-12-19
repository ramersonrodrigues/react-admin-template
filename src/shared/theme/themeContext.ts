/**
 * Contexto do tema: o "canal" por onde o ThemeProvider entrega o tema atual para o app.
 */
import { createContext } from 'react'

/** Escolha da pessoa. */
export type Theme = 'light' | 'dark' | 'system'
/** Tema realmente aplicado (o "system" vira claro ou escuro). */
export type ResolvedTheme = 'light' | 'dark'

export interface ThemeContextValue {
  theme: Theme
  resolvedTheme: ResolvedTheme
  setTheme: (theme: Theme) => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)
