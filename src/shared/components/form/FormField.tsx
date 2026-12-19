/**
 * Base de todos os campos de formulário do app.
 *
 * Liga um campo do React Hook Form ao visual do shadcn/ui (Field): mostra o rótulo, o campo,
 * uma descrição opcional e a mensagem de erro embaixo. Os campos específicos (FormInput,
 * FormSelect...) usam esta base e só dizem QUAL controle desenhar.
 */
import { useId, type ReactNode } from 'react'
import { Controller, type Control, type ControllerRenderProps, type FieldValues, type Path } from 'react-hook-form'
import { Field, FieldDescription, FieldError, FieldLabel } from '@/shared/components/ui/field'

/** Propriedades comuns a todos os campos do app. */
export interface BaseFieldProps<TValues extends FieldValues> {
  /** "control" do useForm. */
  control: Control<TValues>
  /** Nome do campo no formulário. */
  name: Path<TValues>
  /** Rótulo exibido acima do campo (obrigatório por acessibilidade). */
  label: string
  /** Texto de ajuda embaixo do campo. */
  description?: string
  className?: string
}

/** Dados que cada campo recebe para desenhar o seu controle. */
export interface FieldRenderArgs<TValues extends FieldValues> {
  field: ControllerRenderProps<TValues, Path<TValues>>
  /** id do controle (liga o rótulo ao campo). */
  id: string
  /** Verdadeiro quando o campo tem erro. */
  invalid: boolean
}

interface FormFieldProps<TValues extends FieldValues> extends BaseFieldProps<TValues> {
  /** Desenha o controle (input, select...) com os dados recebidos. */
  render: (args: FieldRenderArgs<TValues>) => ReactNode
}

/** Campo genérico: rótulo + controle + descrição + erro. */
export function FormField<TValues extends FieldValues>({
  control,
  name,
  label,
  description,
  className,
  render,
}: FormFieldProps<TValues>) {
  const id = useId()

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid} className={className}>
          <FieldLabel htmlFor={id}>{label}</FieldLabel>
          {render({ field, id, invalid: fieldState.invalid })}
          {description && <FieldDescription>{description}</FieldDescription>}
          <FieldError errors={[fieldState.error]} />
        </Field>
      )}
    />
  )
}
