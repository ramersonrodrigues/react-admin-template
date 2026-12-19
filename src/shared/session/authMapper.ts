/**
 * Mapper da autenticação: traduz as respostas de login/refresh da API (DTO) para o formato
 * usado pelo app (AuthData). Fica em shared porque a renovação automática do token
 * (baseQueryWithReauth) também precisa dele.
 */
import type { AuthData, SessionUser } from './types'

/** Usuário como vem da API. */
export interface SessionUserDto {
  id: number | string
  name: string
  email: string
  avatarUrl?: string | null
  permissions: string[]
}

/** Resposta da API para login e refresh. */
export interface AuthResponseDto {
  accessToken: string
  refreshToken: string
  /** Em quantos SEGUNDOS o token de acesso vence. */
  expiresIn: number
  user: SessionUserDto
}

/** API → app: converte o usuário vindo da API. */
export function toSessionUser(dto: SessionUserDto): SessionUser {
  return {
    id: String(dto.id),
    name: dto.name,
    email: dto.email,
    avatarUrl: dto.avatarUrl ?? null,
    permissions: dto.permissions,
  }
}

/**
 * API → app: converte a resposta de login/refresh.
 * @param now momento atual (permite calcular quando o token vence).
 */
export function toAuthData(dto: AuthResponseDto, now: number = Date.now()): AuthData {
  return {
    accessToken: dto.accessToken,
    refreshToken: dto.refreshToken,
    // A API diz "vence em X segundos"; guardamos o momento exato do vencimento.
    expiresAt: now + dto.expiresIn * 1000,
    user: toSessionUser(dto.user),
  }
}
