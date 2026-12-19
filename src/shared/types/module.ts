/**
 * Tipos que descrevem um módulo do app.
 * Cada módulo (clientes, conta, painel...) se apresenta ao app com um objeto AppModule,
 * dizendo suas rotas, seus itens de menu e (raramente) seu estado global.
 */
import type { Reducer } from '@reduxjs/toolkit'
import type { RouteObject } from 'react-router'
import type { AppIcon } from '@/shared/theme/icons'

/** Um item do menu lateral. */
export interface NavItem {
  /** Texto exibido no menu (em português). */
  title: string
  /** Endereço para onde o item leva. */
  to: string
  /** Ícone do registro de ícones. */
  icon: AppIcon
  /** Permissão necessária para ver o item (ex.: 'customers.view'). Sem permissão = todos veem. */
  permission?: string
}

/** Definição de um módulo: tudo que o app precisa saber para "ligar" o módulo. */
export interface AppModule {
  /** Nome único do módulo (ex.: 'customers'). */
  id: string
  /** Rotas do módulo, exibidas dentro do layout do painel. */
  routes: RouteObject[]
  /** Itens que o módulo adiciona ao menu lateral. */
  nav?: NavItem[]
  /** Estado global do módulo (opcional e raro — prefira useState, RTK Query ou a URL). */
  reducers?: Record<string, Reducer>
}

/** Informações extras de cada rota (o "handle" do React Router). */
export interface RouteHandle {
  /** Título da aba do navegador. */
  title?: string
  /** Texto mostrado na trilha de navegação (breadcrumb). */
  breadcrumb?: string
  /** Permissão necessária para abrir a rota. */
  permission?: string
}
