/**
 * REGISTRO ÚNICO DE MÓDULOS.
 *
 * Para ligar um módulo novo ao app, adicione-o nesta lista — e só aqui.
 * Daqui saem automaticamente: as rotas do painel, os itens do menu lateral e os reducers.
 * A ordem da lista é a ordem dos itens no menu.
 * (O módulo de autenticação fica fora desta lista porque suas rotas são públicas — ver router.tsx.)
 */
import { accountModule } from '@/modules/account'
import { customersModule } from '@/modules/customers'
import { dashboardModule } from '@/modules/dashboard'
import type { AppModule } from '@/shared/types'

export const modules: AppModule[] = [dashboardModule, customersModule, accountModule]
