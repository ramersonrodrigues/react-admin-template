/**
 * Formato do perfil EXATAMENTE como a API envia e recebe.
 * Só as pastas api/ e mappers/ devem usar estes tipos.
 */

/** Perfil do usuário logado, como vem da API. */
export interface ProfileDto {
  id: number
  name: string
  email: string
  phone_number: string | null
  avatar_url: string | null
}

/** Dados que a API espera para atualizar o perfil. */
export interface ProfilePayloadDto {
  name: string
  email: string
  phone_number: string | null
}

/** Dados que a API espera para trocar a senha. */
export interface ChangePasswordPayloadDto {
  current_password: string
  new_password: string
}
