/**
 * Campo de texto longo do formulário (observações, descrição...).
 */
import type { FieldValues } from 'react-hook-form'
import { Textarea } from '@/shared/components/ui/textarea'
import { FormField, type BaseFieldProps } from './FormField'

interface FormTextareaProps<TValues extends FieldValues> extends BaseFieldProps<TValues> {
  placeholder?: string
  rows?: number
}

/** Área de texto ligada ao React Hook Form. */
export function FormTextarea<TValues extends FieldValues>({ placeholder, rows = 4, ...fieldProps }: FormTextareaProps<TValues>) {
  return (
    <FormField
      {...fieldProps}
      render={({ field, id, invalid }) => (
        <Textarea {...field} id={id} rows={rows} placeholder={placeholder} aria-invalid={invalid} value={field.value ?? ''} />
      )}
    />
  )
}
