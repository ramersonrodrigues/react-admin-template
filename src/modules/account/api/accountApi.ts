/**
 * Chamadas à API de "Minha conta".
 */
import { baseApi } from '@/shared/api/baseApi'
import { toChangePasswordPayload, toProfile, toProfilePayload } from '../mappers/profileMapper'
import type { ChangePasswordFormValues, ProfileFormValues } from '../schemas/accountSchemas'
import type { ProfileDto } from '../types/profile.dto'
import type { Profile } from '../types/profile.model'

export const accountApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /** Busca o perfil do usuário logado. */
    getProfile: build.query<Profile, void>({
      query: () => '/account/profile',
      transformResponse: (dto: ProfileDto) => toProfile(dto),
      providesTags: ['Account'],
    }),
    /** Atualiza o perfil. */
    updateProfile: build.mutation<Profile, ProfileFormValues>({
      query: (values) => ({ url: '/account/profile', method: 'PUT', body: toProfilePayload(values) }),
      transformResponse: (dto: ProfileDto) => toProfile(dto),
      invalidatesTags: ['Account'],
    }),
    /** Troca a senha. */
    changePassword: build.mutation<void, ChangePasswordFormValues>({
      query: (values) => ({ url: '/account/password', method: 'POST', body: toChangePasswordPayload(values) }),
    }),
  }),
})

export const { useGetProfileQuery, useUpdateProfileMutation, useChangePasswordMutation } = accountApi
