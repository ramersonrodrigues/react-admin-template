/**
 * Regras de validação do formulário de cliente.
 * As mensagens aparecem para o usuário, por isso ficam em português.
 */
import { z } from 'zod'

export const customerSchema = z.object({
  name: z.string().trim().min(1, 'Informe o nome'),
  email: z.email('E-mail inválido'),
  phone: z.string().trim(),
  // Data só com dia ("AAAA-MM-DD") ou vazio, quando a pessoa não informar.
  birthDate: z.union([z.iso.date('Data inválida'), z.literal('')]),
  status: z.enum(['active', 'inactive']),
})

/** Valores do formulário de cliente (gerado a partir do schema acima). */
export type CustomerFormValues = z.infer<typeof customerSchema>
