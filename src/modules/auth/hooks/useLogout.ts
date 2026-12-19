/**
 * Regra de sair do sistema.
 * Avisa a API (para invalidar o refresh token) e encerra a sessão local — mesmo que a API
 * não responda, a pessoa sai.
 */
import { useCallback } from 'react'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { clearSession, selectAuth } from '@/shared/session'
import { useLogoutMutation } from '../api/authApi'

/** @returns função logout. */
export function useLogout() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const auth = useAppSelector(selectAuth)
  const [logoutRequest] = useLogoutMutation()

  const logout = useCallback(async () => {
    if (auth) {
      // Se a API falhar, seguimos mesmo assim: a sessão local precisa ser encerrada.
      await logoutRequest({ refreshToken: auth.refreshToken })
        .unwrap()
        .catch(() => undefined)
    }
    dispatch(clearSession('logout'))
    navigate('/login', { replace: true })
    toast.success('Você saiu do sistema')
  }, [auth, dispatch, logoutRequest, navigate])

  return { logout }
}
