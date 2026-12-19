/**
 * Versões "tipadas" dos hooks do Redux. Use estes em vez de useDispatch/useSelector puros:
 * o TypeScript passa a conhecer o formato do estado e as ações do app.
 * (Só tipos são importados do store, então não há dependência circular.)
 */
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from './store'

/** useDispatch que conhece as ações do app. */
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
/** useSelector que conhece o formato do estado. */
export const useAppSelector = useSelector.withTypes<RootState>()
