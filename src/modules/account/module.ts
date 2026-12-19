/**
 * Definição do módulo "Minha conta".
 * Não aparece no menu lateral: é acessado pelo menu do avatar, no cabeçalho.
 */
import type { AppModule } from '@/shared/types'
import { accountRoutes } from './routes'

export const accountModule: AppModule = {
  id: 'account',
  routes: accountRoutes,
}
