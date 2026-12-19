/**
 * Mantém o navegador (localStorage) sincronizado com a sessão do Redux.
 *
 * Funciona como um "ouvinte": sempre que a sessão muda, ele salva; quando a sessão termina,
 * ele apaga os dados salvos e limpa o cache de dados da API (para o próximo usuário não ver
 * dados do anterior).
 */
import { createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit'
import { baseApi } from '@/shared/api/baseApi'
import { clearAuth, saveAuth } from './authStorage'
import { clearSession, setSession, updateSessionUser, type SessionState } from './sessionSlice'

export const sessionPersistence = createListenerMiddleware()

// Login, renovação de token ou perfil atualizado → salva no navegador.
sessionPersistence.startListening({
  matcher: isAnyOf(setSession, updateSessionUser),
  effect: (_action, listenerApi) => {
    const { auth } = (listenerApi.getState() as { session: SessionState }).session
    if (auth) saveAuth(auth)
  },
})

// Sessão encerrada → apaga do navegador e limpa o cache da API.
sessionPersistence.startListening({
  actionCreator: clearSession,
  effect: (_action, listenerApi) => {
    clearAuth()
    listenerApi.dispatch(baseApi.util.resetApiState())
  },
})
