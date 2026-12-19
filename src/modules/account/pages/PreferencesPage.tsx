/**
 * Aba "Preferências" da área Minha conta.
 */
import { ThemePreference } from '../components/ThemePreference'
import { usePreferences } from '../hooks/usePreferences'

/** Tela de preferências. */
export function PreferencesPage() {
  const preferences = usePreferences()

  return <ThemePreference value={preferences.theme} onChange={preferences.changeTheme} />
}
