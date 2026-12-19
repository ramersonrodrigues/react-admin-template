/**
 * "Carteiro" de todas as requisições do app.
 *
 * Toda chamada à API passa por aqui. Ele:
 * 1. coloca o token de acesso no cabeçalho Authorization;
 * 2. se o token já venceu, pede um token novo ANTES de enviar;
 * 3. se a API responder 401 (não autorizado), pede um token novo e tenta de novo UMA vez;
 * 4. se não conseguir um token novo, encerra a sessão (a pessoa volta para o login).
 *
 * Se várias requisições precisarem de token novo ao mesmo tempo, só UMA renovação é feita
 * e todas esperam por ela (a "trava" refreshInProgress).
 */
import {
  fetchBaseQuery,
  type BaseQueryApi,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react'
import { env } from '@/shared/config/env'
import { toAuthData, type AuthResponseDto } from '@/shared/session/authMapper'
import { clearSession, setSession, type SessionState } from '@/shared/session/sessionSlice'

/** Renova o token um pouco antes de vencer (30 segundos), para não falhar no meio do caminho. */
const EXPIRATION_MARGIN_MS = 30_000

/** Endereços que não exigem login (não tentamos renovar token neles). */
const PUBLIC_ENDPOINTS = ['/auth/login', '/auth/refresh', '/auth/forgot-password', '/auth/reset-password']

/** Lê a sessão atual do Redux. */
function getAuth(api: BaseQueryApi) {
  return (api.getState() as { session: SessionState }).session.auth
}

/** Requisição "pura": endereço da API + token no cabeçalho. */
const rawBaseQuery = fetchBaseQuery({
  baseUrl: env.apiUrl,
  timeout: 30_000,
  prepareHeaders: (headers, api) => {
    const token = (api.getState() as { session: SessionState }).session.auth?.accessToken
    if (token) headers.set('Authorization', `Bearer ${token}`)
    return headers
  },
})

// Guarda a renovação em andamento, para as outras requisições esperarem por ela.
let refreshInProgress: Promise<boolean> | null = null

/**
 * Pede um token novo à API usando o refresh token.
 * @returns true se conseguiu renovar.
 */
function refreshSession(api: BaseQueryApi, extraOptions: object): Promise<boolean> {
  if (!refreshInProgress) {
    refreshInProgress = (async () => {
      const refreshToken = getAuth(api)?.refreshToken
      if (!refreshToken) return false

      const result = await rawBaseQuery({ url: '/auth/refresh', method: 'POST', body: { refreshToken } }, api, extraOptions)
      if (!result.data) return false

      api.dispatch(setSession(toAuthData(result.data as AuthResponseDto)))
      return true
    })().finally(() => {
      refreshInProgress = null
    })
  }
  return refreshInProgress
}

/** Erro devolvido quando a sessão não pode ser renovada. */
const sessionExpiredError: FetchBaseQueryError = {
  status: 401,
  data: { message: 'Sua sessão expirou. Entre novamente.' },
}

export const baseQueryWithReauth: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions,
) => {
  const url = typeof args === 'string' ? args : args.url
  const isPublic = PUBLIC_ENDPOINTS.some((endpoint) => url.startsWith(endpoint))
  const auth = getAuth(api)

  // 1. Token vencido (ou quase): renova antes de enviar.
  if (!isPublic && auth && Date.now() >= auth.expiresAt - EXPIRATION_MARGIN_MS) {
    const renewed = await refreshSession(api, extraOptions)
    if (!renewed) {
      api.dispatch(clearSession('expired'))
      return { error: sessionExpiredError }
    }
  }

  let result = await rawBaseQuery(args, api, extraOptions)

  // 2. A API recusou o token: tenta renovar e repetir uma única vez.
  if (result.error?.status === 401 && !isPublic && getAuth(api)) {
    const renewed = await refreshSession(api, extraOptions)
    if (renewed) {
      result = await rawBaseQuery(args, api, extraOptions)
    } else {
      api.dispatch(clearSession('expired'))
    }
  }

  return result
}
