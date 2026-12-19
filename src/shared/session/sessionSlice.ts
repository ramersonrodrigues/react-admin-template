/**
 * Estado da sessão no Redux: quem está logado.
 *
 * Ao abrir o app, a sessão já começa com o que estiver salvo no navegador — por isso a pessoa
 * continua logada depois de recarregar a página. Salvar e apagar do navegador NÃO acontece
 * aqui (os reducers precisam ser "puros"); isso é feito em sessionPersistence.ts.
 */
import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { loadAuth } from './authStorage'
import type { AuthData, SessionEndReason, SessionUser } from './types'

export interface SessionState {
  /** Dados de autenticação, ou null quando ninguém está logado. */
  auth: AuthData | null
  /** Por que a última sessão terminou (para avisar no login, ex.: "sua sessão expirou"). */
  endReason: SessionEndReason | null
}

const initialState: SessionState = {
  auth: loadAuth(),
  endReason: null,
}

export const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    /** Inicia ou renova a sessão (login e renovação do token). */
    setSession(state, action: PayloadAction<AuthData>) {
      state.auth = action.payload
      state.endReason = null
    },
    /** Atualiza os dados do usuário logado (ex.: depois de editar o perfil). */
    updateSessionUser(state, action: PayloadAction<SessionUser>) {
      if (state.auth) state.auth.user = action.payload
    },
    /** Encerra a sessão. */
    clearSession(state, action: PayloadAction<SessionEndReason>) {
      state.auth = null
      state.endReason = action.payload
    },
  },
})

export const { setSession, updateSessionUser, clearSession } = sessionSlice.actions
export const sessionReducer = sessionSlice.reducer

/** Formato mínimo do estado global que os seletores abaixo precisam. */
interface StateWithSession {
  session: SessionState
}

/** Dados de autenticação atuais (ou null). */
export const selectAuth = (state: StateWithSession) => state.session.auth
/** Usuário logado (ou null). */
export const selectCurrentUser = (state: StateWithSession) => state.session.auth?.user ?? null
/** Verdadeiro se há alguém logado. */
export const selectIsAuthenticated = (state: StateWithSession) => state.session.auth !== null
/** Motivo do fim da última sessão. */
export const selectSessionEndReason = (state: StateWithSession) => state.session.endReason
