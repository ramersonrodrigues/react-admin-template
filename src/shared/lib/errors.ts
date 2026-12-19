/**
 * Ajudantes para lidar com erros vindos da API.
 *
 * O RTK Query devolve erros em formatos técnicos. Estas funções transformam esses erros em
 * mensagens em português para o usuário e em erros por campo para os formulários.
 */
import type { FieldValues, Path, UseFormSetError } from 'react-hook-form'

/** Mapa "nome do campo do formulário → mensagem de erro". */
export type FieldErrorsMap<TValues> = Partial<Record<keyof TValues & string, string>>

/** Formato do corpo de erro que a API devolve (ex.: { message: 'E-mail já cadastrado' }). */
interface ApiErrorBody {
  message?: unknown
  errors?: unknown
}

/** Confere se o valor parece um erro HTTP do RTK Query: { status, data }. */
function isHttpError(error: unknown): error is { status: number | string; data?: unknown } {
  return typeof error === 'object' && error !== null && 'status' in error
}

/** Lê o campo "message" do corpo do erro, se existir e for texto. */
function readApiMessage(data: unknown): string | null {
  if (typeof data === 'object' && data !== null) {
    const message = (data as ApiErrorBody).message
    if (typeof message === 'string' && message.trim() !== '') return message
  }
  return null
}

/**
 * Converte qualquer erro em uma mensagem amigável, em português, para mostrar ao usuário.
 * @param error erro recebido no catch (de uma chamada à API ou outro).
 */
export function getErrorMessage(error: unknown): string {
  if (isHttpError(error)) {
    // Erros sem resposta do servidor (sem internet, servidor fora do ar, demora demais).
    if (error.status === 'FETCH_ERROR') return 'Não foi possível conectar ao servidor. Verifique sua internet.'
    if (error.status === 'TIMEOUT_ERROR') return 'O servidor demorou para responder. Tente novamente.'
    if (error.status === 'PARSING_ERROR') return 'O servidor respondeu em um formato inesperado.'

    // Quando a API manda uma mensagem própria, ela é a melhor explicação.
    const apiMessage = readApiMessage(error.data)
    if (apiMessage) return apiMessage

    if (error.status === 401) return 'Sua sessão expirou. Entre novamente.'
    if (error.status === 403) return 'Você não tem permissão para fazer isso.'
    if (error.status === 404) return 'O item procurado não foi encontrado.'
    if (typeof error.status === 'number' && error.status >= 500) return 'Erro no servidor. Tente novamente em instantes.'
  }

  // Erros comuns do JavaScript têm a propriedade "message".
  if (error instanceof Error && error.message) return error.message

  return 'Algo deu errado. Tente novamente.'
}

/**
 * Lê os erros por campo de uma resposta 422 (validação) da API.
 * Exemplo de resposta: { message: 'Dados inválidos', errors: { email: 'E-mail já cadastrado' } }
 * @returns os erros com os nomes de campo DA API, ou null se não for um erro de validação.
 */
export function getApiFieldErrors(error: unknown): Record<string, string> | null {
  if (!isHttpError(error) || error.status !== 422) return null

  const errors = typeof error.data === 'object' && error.data !== null ? (error.data as ApiErrorBody).errors : null
  if (typeof errors !== 'object' || errors === null) return null

  // Guarda só os erros que são texto, ignorando qualquer coisa inesperada.
  const fieldErrors: Record<string, string> = {}
  for (const [field, message] of Object.entries(errors)) {
    if (typeof message === 'string') fieldErrors[field] = message
  }
  return Object.keys(fieldErrors).length > 0 ? fieldErrors : null
}

/**
 * Mostra os erros embaixo dos campos do formulário.
 * @param setError função setError do React Hook Form.
 * @param fieldErrors erros já com os nomes de campo DO FORMULÁRIO (traduzidos pelo mapper).
 * @returns true se pelo menos um campo recebeu erro.
 */
export function applyFieldErrors<TValues extends FieldValues>(
  setError: UseFormSetError<TValues>,
  fieldErrors: FieldErrorsMap<TValues>,
): boolean {
  const entries = Object.entries(fieldErrors).filter((entry): entry is [string, string] => typeof entry[1] === 'string')

  entries.forEach(([field, message], index) => {
    // O primeiro campo com erro recebe o foco, para a pessoa ver logo o que corrigir.
    setError(field as Path<TValues>, { type: 'server', message }, { shouldFocus: index === 0 })
  })

  return entries.length > 0
}
