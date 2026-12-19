/**
 * Mapper do perfil: traduz os dados entre a API (DTO) e o app (Model).
 * Se a API mudar o nome ou o formato de um campo, só este arquivo precisa mudar.
 */
import type { FieldErrorsMap } from '@/shared/lib/errors'
import type { SessionUser } from '@/shared/session'
import type { ChangePasswordFormValues, ProfileFormValues } from '../schemas/accountSchemas'
import type { ChangePasswordPayloadDto, ProfileDto, ProfilePayloadDto } from '../types/profile.dto'
import type { Profile } from '../types/profile.model'

/** API → app: converte o perfil. */
export function toProfile(dto: ProfileDto): Profile {
  return {
    id: String(dto.id),
    name: dto.name,
    email: dto.email,
    phone: dto.phone_number,
    avatarUrl: dto.avatar_url,
  }
}

/** App → formulário: preenche o formulário com o perfil atual. */
export function toProfileFormValues(profile: Profile): ProfileFormValues {
  return { name: profile.name, email: profile.email, phone: profile.phone ?? '' }
}

/** Formulário → API: monta os dados para atualizar o perfil. */
export function toProfilePayload(values: ProfileFormValues): ProfilePayloadDto {
  return {
    name: values.name,
    email: values.email,
    // Campo vazio vira null, que é como a API representa "sem telefone".
    phone_number: values.phone === '' ? null : values.phone,
  }
}

/** Formulário → API: monta os dados para trocar a senha. */
export function toChangePasswordPayload(values: ChangePasswordFormValues): ChangePasswordPayloadDto {
  return { current_password: values.currentPassword, new_password: values.newPassword }
}

/** Perfil atualizado → usuário da sessão (mantém as permissões que o perfil não traz). */
export function toUpdatedSessionUser(currentUser: SessionUser, profile: Profile): SessionUser {
  return { ...currentUser, name: profile.name, email: profile.email, avatarUrl: profile.avatarUrl }
}

// Qual campo do formulário corresponde a cada campo da API (para mostrar erros no lugar certo).
const profileFieldByApiField: Record<string, keyof ProfileFormValues> = {
  name: 'name',
  email: 'email',
  phone_number: 'phone',
}
const passwordFieldByApiField: Record<string, keyof ChangePasswordFormValues> = {
  current_password: 'currentPassword',
  new_password: 'newPassword',
}

/** Traduz erros por campo da API usando um mapa de nomes. */
function translateFieldErrors<TValues>(
  apiErrors: Record<string, string>,
  fieldMap: Record<string, keyof TValues & string>,
): FieldErrorsMap<TValues> {
  const formErrors: FieldErrorsMap<TValues> = {}
  for (const [apiField, message] of Object.entries(apiErrors)) {
    const formField = fieldMap[apiField]
    if (formField) formErrors[formField] = message
  }
  return formErrors
}

/** Erros da API → erros do formulário de perfil. */
export function toProfileFieldErrors(apiErrors: Record<string, string>): FieldErrorsMap<ProfileFormValues> {
  return translateFieldErrors<ProfileFormValues>(apiErrors, profileFieldByApiField)
}

/** Erros da API → erros do formulário de senha. */
export function toChangePasswordFieldErrors(apiErrors: Record<string, string>): FieldErrorsMap<ChangePasswordFormValues> {
  return translateFieldErrors<ChangePasswordFormValues>(apiErrors, passwordFieldByApiField)
}
