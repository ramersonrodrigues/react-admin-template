/**
 * Formato de cliente usado DENTRO do app (telas, hooks e componentes).
 * Pode ser diferente da API: aqui usamos nomes claros e tipos práticos.
 */

/** Situação do cliente no app. */
export type CustomerStatus = 'active' | 'inactive'

/** Cliente pronto para ser usado nas telas. */
export interface Customer {
  id: string
  name: string
  email: string
  phone: string | null
  birthDate: Date | null
  status: CustomerStatus
  createdAt: Date
}
