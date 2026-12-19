/** Sessão do usuário: estado, permissões e persistência. */
export { Can } from './Can'
export { toAuthData, toSessionUser, type AuthResponseDto, type SessionUserDto } from './authMapper'
export {
  clearSession,
  selectAuth,
  selectCurrentUser,
  selectIsAuthenticated,
  selectSessionEndReason,
  sessionReducer,
  setSession,
  updateSessionUser,
  type SessionState,
} from './sessionSlice'
export { sessionPersistence } from './sessionPersistence'
export { startSessionSync } from './sessionSync'
export type { AuthData, SessionEndReason, SessionUser } from './types'
export { useHasPermission } from './useHasPermission'
