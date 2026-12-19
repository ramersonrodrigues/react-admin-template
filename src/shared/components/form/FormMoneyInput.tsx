/**
 * Campo de dinheiro do formulário.
 * O valor guardado no formulário é sempre em CENTAVOS (número inteiro).
 * A pessoa digita só números e o campo vai formatando: 1 → R$ 0,01; 12990 → R$ 129,90.
 */
import type { FieldValues } from 'react-hook-form'
import { Input } from '@/shared/components/ui/input'
import { formatMoney, parseMoneyInput } from '@/shared/lib/money'
import { FormField, type BaseFieldProps } from './FormField'

/** Campo de dinheiro (em centavos) ligado ao React Hook Form. */
export function FormMoneyInput<TValues extends FieldValues>(fieldProps: BaseFieldProps<TValues>) {
  return (
    <FormField
      {...fieldProps}
      render={({ field, id, invalid }) => (
        <Input
          id={id}
          ref={field.ref}
          name={field.name}
          onBlur={field.onBlur}
          inputMode="numeric"
          aria-invalid={invalid}
          value={formatMoney(Number(field.value) || 0)}
          onChange={(event) => field.onChange(parseMoneyInput(event.target.value))}
        />
      )}
    />
  )
}
