/**
 * Mapper de clientes: traduz os dados entre a API (DTO) e o app (Model).
 * Se a API mudar o nome ou o formato de um campo, só este arquivo precisa mudar.
 */
import { parseDateOnly, parseDateTime, toDateOnlyString } from '@/shared/lib/dates'
import type { FieldErrorsMap } from '@/shared/lib/errors'
import type { ListParams } from '@/shared/types'
import type { CustomerFormValues } from '../schemas/customerSchema'
import type { CustomerDto, CustomerPayloadDto } from '../types/customer.dto'
import type { Customer } from '../types/customer.model'

/** API → app: converte um cliente recebido da API para o formato das telas. */
export function toCustomer(dto: CustomerDto): Customer {
  return {
    id: String(dto.id),
    name: dto.full_name,
    email: dto.email,
    phone: dto.phone_number,
    // Data só com dia: NÃO usar new Date(texto), senão no Brasil ela aparece um dia antes.
    birthDate: dto.birth_date ? parseDateOnly(dto.birth_date) : null,
    status: dto.is_active ? 'active' : 'inactive',
    // Data e hora vêm como texto; transformamos em Date para formatar com facilidade.
    createdAt: parseDateTime(dto.created_at),
  }
}

/** Formulário → API: monta os dados no formato que a API espera receber. */
export function toCustomerPayload(values: CustomerFormValues): CustomerPayloadDto {
  return {
    full_name: values.name,
    email: values.email,
    // Campo vazio no formulário vira null, que é como a API representa "não informado".
    phone_number: values.phone === '' ? null : values.phone,
    birth_date: values.birthDate === '' ? null : values.birthDate,
    is_active: values.status === 'active',
  }
}

/** App → formulário: preenche o formulário de edição com um cliente existente. */
export function toCustomerFormValues(customer: Customer): CustomerFormValues {
  return {
    name: customer.name,
    email: customer.email,
    phone: customer.phone ?? '',
    birthDate: customer.birthDate ? toDateOnlyString(customer.birthDate) : '',
    status: customer.status,
  }
}

// Qual campo do formulário corresponde a cada campo da API.
// Usado para mostrar o erro da API embaixo do campo certo na tela.
const formFieldByApiField: Record<string, keyof CustomerFormValues> = {
  full_name: 'name',
  email: 'email',
  phone_number: 'phone',
  birth_date: 'birthDate',
  is_active: 'status',
}

/**
 * Erros da API → erros do formulário.
 * Recebe os erros por campo no formato da API (ex.: { full_name: 'Já existe' })
 * e devolve no formato do formulário (ex.: { name: 'Já existe' }).
 * Campos que o formulário não conhece são ignorados.
 */
export function toCustomerFieldErrors(apiErrors: Record<string, string>): FieldErrorsMap<CustomerFormValues> {
  const formErrors: FieldErrorsMap<CustomerFormValues> = {}
  for (const [apiField, message] of Object.entries(apiErrors)) {
    const formField = formFieldByApiField[apiField]
    if (formField) formErrors[formField] = message
  }
  return formErrors
}

// Nome de cada campo ordenável no app → nome do mesmo campo na API.
const apiSortFieldByModelField: Record<string, string> = {
  name: 'full_name',
  email: 'email',
  createdAt: 'created_at',
}

/**
 * App → API: traduz os parâmetros da listagem.
 * A tabela ordena pelos nomes do app (ex.: "createdAt"); a API conhece "created_at".
 */
export function toCustomerListParams(params: ListParams): ListParams {
  return { ...params, sort: params.sort ? (apiSortFieldByModelField[params.sort] ?? params.sort) : undefined }
}
