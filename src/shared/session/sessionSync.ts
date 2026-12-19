/**
 * Sincroniza a sessão entre abas do navegador.
 *
 * Se a pessoa sair (logout) em uma aba, todas as outras abas também saem.
 * Se uma aba renovar o token, as outras passam a usar o token novo.
 * O navegador avisa as outras abas pelo evento "storage" quando os dados salvos mudam.
 */
import type { Dispatch } from '@reduxjs/toolkit'
import { AUTH_STORAGE_KEY, parseStoredAuth } from './authStorage'
import { clearSession, setSession } from './sessionSlice'

/**
 * Começa a escutar mudanças feitas por outras abas.
 * @returns função para parar de escutar.
 */
export function startSessionSync(dispatch: Dispatch): () => void {
  function handleStorageChange(event: StorageEvent) {
    // Ignora mudanças em outras chaves.
    if (event.key !== AUTH_STORAGE_KEY) return

    const auth = parseStoredAuth(event.newValue)
    if (auth) {
      dispatch(setSession(auth))
    } else {
      dispatch(clearSession('logout'))
    }
  }

  window.addEventListener('storage', handleStorageChange)
  return () => window.removeEventListener('storage', handleStorageChange)
}
