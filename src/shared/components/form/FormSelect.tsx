/**
 * Campo de escolha (lista de opções) do formulário.
 */
import type { FieldValues } from 'react-hook-form'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/components/ui/select'
import { FormField, type BaseFieldProps } from './FormField'

/** Uma opção da lista. */
export interface SelectOption {
  value: string
  label: string
}

interface FormSelectProps<TValues extends FieldValues> extends BaseFieldProps<TValues> {
  options: SelectOption[]
  placeholder?: string
}

/** Lista de opções ligada ao React Hook Form. */
export function FormSelect<TValues extends FieldValues>({
  options,
  placeholder = 'Selecione',
  ...fieldProps
}: FormSelectProps<TValues>) {
  return (
    <FormField
      {...fieldProps}
      render={({ field, id, invalid }) => (
        <Select name={field.name} value={field.value ?? ''} onValueChange={field.onChange}>
          <SelectTrigger id={id} ref={field.ref} onBlur={field.onBlur} aria-invalid={invalid} className="w-full">
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    />
  )
}
