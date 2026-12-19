/**
 * Regras de validação dos formulários de "Minha conta".
 */
import { z } from 'zod'

/** Formulário de perfil. */
export const profileSchema = z.object({
  name: z.string().trim().min(1, 'Informe o nome'),
  email: z.email('Informe um e-mail válido'),
  phone: z.string().trim(),
})
export type ProfileFormValues = z.infer<typeof profileSchema>

/** Formulário de troca de senha. */
export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Informe a senha atual'),
    newPassword: z.string().min(8, 'A nova senha precisa ter pelo menos 8 caracteres'),
    confirmPassword: z.string().min(1, 'Repita a nova senha'),
  })
  // A confirmação precisa ser igual à nova senha.
  .refine((values) => values.newPassword === values.confirmPassword, {
    message: 'As senhas não conferem',
    path: ['confirmPassword'],
  })
export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>
