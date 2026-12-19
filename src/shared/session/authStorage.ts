/**
 * Guarda os dados de autenticação no navegador (localStorage).
 *
 * Este é o ÚNICO arquivo do app que pode mexer no localStorage para a sessão.
 * Ao ler, os dados são conferidos: se alguém tiver alterado ou se estiverem corrompidos,
 * eles são apagados e a pessoa precisa entrar de novo.
 *
 * Segurança: qualquer script que rode na página consegue ler o localStorage. Por isso guardamos
 * só o necessário (tokens e dados básicos do usuário) e nunca senhas ou dados sensíveis.
 */
import { z } from 'zod'
import { appConfig } from '@/shared/config/app'
import type { AuthData } from './types'

/** Nome da chave no localStorage. Cada app tem a sua, para não misturar sessões. */
export const AUTH_STORAGE_KEY = `${appConfig.id}:auth`

/** Formato esperado dos dados salvos. */
const authDataSchema = z.object({
  accessToken: z.string().min(1),
  refreshToken: z.string().min(1),
  expiresAt: z.number(),
  user: z.object({
    id: z.string(),
    name: z.string(),
    email: z.string(),
    avatarUrl: z.string().nullable(),
    permissions: z.array(z.string()),
  }),
})

/**
 * Confere e converte o texto salvo em AuthData.
 * @returns os dados, ou null se estiverem ausentes ou inválidos.
 */
export function parseStoredAuth(rawText: string | null): AuthData | null {
  if (!rawText) return null
  try {
    const result = authDataSchema.safeParse(JSON.parse(rawText))
    return result.success ? result.data : null
  } catch {
    // JSON quebrado: tratamos como "não há sessão".
    return null
  }
}

/** Lê a sessão salva. Se estiver inválida, apaga e devolve null. */
export function loadAuth(): AuthData | null {
  const rawText = localStorage.getItem(AUTH_STORAGE_KEY)
  const auth = parseStoredAuth(rawText)
  if (rawText && !auth) localStorage.removeItem(AUTH_STORAGE_KEY)
  return auth
}

/** Salva a sessão. */
export function saveAuth(auth: AuthData): void {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth))
}

/** Apaga a sessão salva. */
export function clearAuth(): void {
  localStorage.removeItem(AUTH_STORAGE_KEY)
}
