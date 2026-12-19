/**
 * Tema claro/escuro do app.
 *
 * Guarda a escolha da pessoa (claro, escuro ou "do sistema") no navegador e aplica a classe
 * "dark" no <html>. Quando a escolha é "do sistema", acompanha a configuração do aparelho.
 * (Feito aqui em vez de usar uma biblioteca para não precisar de <script> inline — que a nossa
 * política de segurança de conteúdo, CSP, bloqueia.)
 */
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { appConfig } from '@/shared/config/app'
import { ThemeContext, type ResolvedTheme, type Theme } from './themeContext'

const STORAGE_KEY = `${appConfig.id}:theme`
const darkQuery = '(prefers-color-scheme: dark)'

/** Lê a escolha salva (preferência visual, não é dado sensível). */
function readSavedTheme(): Theme {
  const saved = localStorage.getItem(STORAGE_KEY)
  return saved === 'light' || saved === 'dark' ? saved : 'system'
}

/** Tema do aparelho agora. */
function getSystemTheme(): ResolvedTheme {
  return window.matchMedia(darkQuery).matches ? 'dark' : 'light'
}

/** Provedor do tema: envolva o app com ele. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(readSavedTheme)
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(getSystemTheme)
  const resolvedTheme = theme === 'system' ? systemTheme : theme

  // Acompanha mudanças do tema do aparelho (ex.: modo escuro automático à noite).
  useEffect(() => {
    const media = window.matchMedia(darkQuery)
    const handleChange = () => setSystemTheme(media.matches ? 'dark' : 'light')
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [])

  // Aplica a classe "dark" no <html>; o theme.css troca as cores a partir dela.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', resolvedTheme === 'dark')
    document.documentElement.style.colorScheme = resolvedTheme
  }, [resolvedTheme])

  const setTheme = useCallback((next: Theme) => {
    localStorage.setItem(STORAGE_KEY, next)
    setThemeState(next)
  }, [])

  const value = useMemo(() => ({ theme, resolvedTheme, setTheme }), [theme, resolvedTheme, setTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
