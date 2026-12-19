/**
 * Formato dos dados de cliente EXATAMENTE como a API envia e recebe.
 * Só as pastas api/ e mappers/ devem usar estes tipos.
 */

/** Cliente como vem da API. */
export interface CustomerDto {
  id: number
  full_name: string
  email: string
  phone_number: string | null
  birth_date: string | null // só data, sem hora: "AAAA-MM-DD"
  is_active: boolean
  created_at: string // data e hora em texto (ISO 8601, com fuso)
}

/** Dados que a API espera receber para criar/editar um cliente. */
export interface CustomerPayloadDto {
  full_name: string
  email: string
  phone_number: string | null
  birth_date: string | null
  is_active: boolean
}
