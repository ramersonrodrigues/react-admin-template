/**
 * Formulário de perfil. Só desenha os campos: salvar fica no hook useProfileForm.
 */
import type { UseFormReturn } from 'react-hook-form'
import { FormInput } from '@/shared/components/form'
import { Button } from '@/shared/components/ui/button'
import { FieldGroup } from '@/shared/components/ui/field'
import { SpinnerIcon } from '@/shared/theme/icons'
import type { ProfileFormValues } from '../schemas/accountSchemas'

interface ProfileFormProps {
  form: UseFormReturn<ProfileFormValues>
  onSubmit: () => void
  isSaving: boolean
}

/** Campos de nome, e-mail e telefone. */
export function ProfileForm({ form, onSubmit, isSaving }: ProfileFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <FieldGroup className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <FormInput control={form.control} name="name" label="Nome" autoComplete="name" className="md:col-span-2" />
        <FormInput control={form.control} name="email" label="E-mail" type="email" autoComplete="email" inputMode="email" />
        <FormInput control={form.control} name="phone" label="Telefone" type="tel" autoComplete="tel" inputMode="tel" />
      </FieldGroup>
      <div className="flex justify-end">
        <Button type="submit" className="w-full sm:w-auto" disabled={isSaving}>
          {isSaving && <SpinnerIcon className="animate-spin" />}
          {isSaving ? 'Salvando…' : 'Salvar alterações'}
        </Button>
      </div>
    </form>
  )
}
