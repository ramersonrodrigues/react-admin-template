/**
 * Chamadas à API de autenticação.
 * As respostas de login passam pelo mapper (toAuthData) antes de chegar ao app.
 */
import { baseApi } from '@/shared/api/baseApi'
import { toAuthData, type AuthData, type AuthResponseDto } from '@/shared/session'
import type { ForgotPasswordFormValues, LoginFormValues } from '../schemas/authSchemas'

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /** Entra no sistema com e-mail e senha. */
    login: build.mutation<AuthData, LoginFormValues>({
      query: (values) => ({ url: '/auth/login', method: 'POST', body: { email: values.email, password: values.password } }),
      transformResponse: (dto: AuthResponseDto) => toAuthData(dto),
    }),
    /** Sai do sistema: pede para a API invalidar o refresh token. */
    logout: build.mutation<void, { refreshToken: string }>({
      query: (body) => ({ url: '/auth/logout', method: 'POST', body }),
    }),
    /** Pede o envio do link de redefinição de senha por e-mail. */
    forgotPassword: build.mutation<void, ForgotPasswordFormValues>({
      query: (values) => ({ url: '/auth/forgot-password', method: 'POST', body: { email: values.email } }),
    }),
    /** Define a nova senha usando o código recebido por e-mail. */
    resetPassword: build.mutation<void, { token: string; password: string }>({
      query: (body) => ({ url: '/auth/reset-password', method: 'POST', body }),
    }),
  }),
})

export const { useLoginMutation, useLogoutMutation, useForgotPasswordMutation, useResetPasswordMutation } = authApi
