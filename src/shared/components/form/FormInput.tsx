/**
 * Campo de texto do formulário (nome, e-mail, telefone, senha...).
 */
import type { ComponentProps } from 'react'
import type { FieldValues } from 'react-hook-form'
import { Input } from '@/shared/components/ui/input'
import { FormField, type BaseFieldProps } from './FormField'

interface FormInputProps<TValues extends FieldValues> extends BaseFieldProps<TValues> {
  type?: ComponentProps<'input'>['type']
  placeholder?: string
  /** Teclado mostrado no celular (ex.: 'tel', 'email', 'numeric'). */
  inputMode?: ComponentProps<'input'>['inputMode']
  /** Ajuda o navegador a preencher automaticamente (ex.: 'email', 'current-password'). */
  autoComplete?: string
}

/** Campo de texto ligado ao React Hook Form. */
export function FormInput<TValues extends FieldValues>({
  type = 'text',
  placeholder,
  inputMode,
  autoComplete,
  ...fieldProps
}: FormInputProps<TValues>) {
  return (
    <FormField
      {...fieldProps}
      render={({ field, id, invalid }) => (
        <Input
          {...field}
          id={id}
          type={type}
          placeholder={placeholder}
          inputMode={inputMode}
          autoComplete={autoComplete}
          aria-invalid={invalid}
          value={field.value ?? ''}
        />
      )}
    />
  )
}
