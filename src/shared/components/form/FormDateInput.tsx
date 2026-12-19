/**
 * Campo de data (só o dia, sem hora) do formulário.
 * O valor é sempre texto "AAAA-MM-DD" (ou vazio), sem problemas de fuso horário.
 * No celular, o navegador abre o seletor de data nativo.
 */
import type { FieldValues } from 'react-hook-form'
import { Input } from '@/shared/components/ui/input'
import { FormField, type BaseFieldProps } from './FormField'

/** Campo de data ligado ao React Hook Form. */
export function FormDateInput<TValues extends FieldValues>(fieldProps: BaseFieldProps<TValues>) {
  return (
    <FormField
      {...fieldProps}
      render={({ field, id, invalid }) => (
        <Input {...field} id={id} type="date" aria-invalid={invalid} value={field.value ?? ''} />
      )}
    />
  )
}
