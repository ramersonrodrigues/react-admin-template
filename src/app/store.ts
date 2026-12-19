/**
 * Store do Redux: o "cofre" com o estado global do app.
 *
 * Guarda: o cache da API (RTK Query), a sessão do usuário e o estado dos módulos que precisarem.
 * Os reducers dos módulos vêm automaticamente de app/modules.ts — não registre nada aqui à mão.
 */
import { configureStore, type Reducer } from '@reduxjs/toolkit'
import { baseApi } from '@/shared/api/baseApi'
import { sessionPersistence, sessionReducer, startSessionSync } from '@/shared/session'
import { modules } from './modules'

// Junta os reducers declarados por cada módulo em um único objeto.
const moduleReducers: Record<string, Reducer> = Object.assign({}, ...modules.map((module) => module.reducers ?? {}))

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
    session: sessionReducer,
    ...moduleReducers,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // O cache da API guarda os Models, que usam Date (não "serializável" para o Redux).
      // Datas no cache funcionam bem; ignoramos o aviso SÓ para o cache e as respostas da API.
      serializableCheck: {
        ignoredPaths: [baseApi.reducerPath],
        ignoredActions: ['api/executeQuery/fulfilled', 'api/executeMutation/fulfilled'],
      },
    })
      // Salva/apaga a sessão no navegador quando ela muda.
      .prepend(sessionPersistence.middleware)
      // Necessário para o cache, a revalidação e as tags do RTK Query funcionarem.
      .concat(baseApi.middleware),
})

// Logout ou renovação de token em outra aba do navegador reflete nesta aba também.
startSessionSync(store.dispatch)

/** Formato de todo o estado global. */
export type RootState = ReturnType<typeof store.getState>
/** Tipo do dispatch, já conhecendo as ações do app. */
export type AppDispatch = typeof store.dispatch
