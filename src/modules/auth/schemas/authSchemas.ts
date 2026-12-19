/**
 * Regras de validação dos formulários de autenticação.
 * As mensagens aparecem para o usuário, por isso ficam em português.
 */
import { z } from 'zod'

/** Formulário de login. */
export const loginSchema = z.object({
  email: z.email('Informe um e-mail válido'),
  password: z.string().min(1, 'Informe a senha'),
})
export type LoginFormValues = z.infer<typeof loginSchema>

/** Formulário de "esqueci minha senha". */
export const forgotPasswordSchema = z.object({
  email: z.email('Informe um e-mail válido'),
})
export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>

/** Formulário de nova senha (vindo do link enviado por e-mail). */
export const resetPasswordSchema = z
  .object({
    password: z.string().min(8, 'A senha precisa ter pelo menos 8 caracteres'),
    confirmPassword: z.string().min(1, 'Repita a senha'),
  })
  // Confere se as duas senhas digitadas são iguais.
  .refine((values) => values.password === values.confirmPassword, {
    message: 'As senhas não conferem',
    path: ['confirmPassword'],
  })
export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>
