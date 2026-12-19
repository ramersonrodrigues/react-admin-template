/**
 * Tipos da sessão (quem está logado) no formato usado pelo app.
 */

/** Usuário logado. */
export interface SessionUser {
  id: string
  name: string
  email: string
  avatarUrl: string | null
  /** Lista de permissões do usuário, ex.: ['customers.view', 'customers.create']. */
  permissions: string[]
}

/** Dados de autenticação guardados no navegador enquanto a pessoa está logada. */
export interface AuthData {
  /** Token de acesso curto (15 min), enviado em todas as requisições. */
  accessToken: string
  /** Token usado para pedir um novo token de acesso quando ele vence. */
  refreshToken: string
  /** Momento (em milissegundos) em que o token de acesso vence. */
  expiresAt: number
  user: SessionUser
}

/** Motivo pelo qual a sessão terminou (usado para mostrar um aviso no login). */
export type SessionEndReason = 'logout' | 'expired'
