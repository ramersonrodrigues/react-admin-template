/**
 * Formato do perfil usado DENTRO do app.
 */

/** Perfil do usuário logado. */
export interface Profile {
  id: string
  name: string
  email: string
  phone: string | null
  avatarUrl: string | null
}
