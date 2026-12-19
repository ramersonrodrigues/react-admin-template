/**
 * Ajudantes de dinheiro.
 *
 * No app inteiro, dinheiro é guardado como NÚMERO INTEIRO DE CENTAVOS (R$ 129,90 = 12990).
 * Motivo: computadores erram contas com números quebrados (0.1 + 0.2 dá 0.30000000000000004).
 * Com centavos inteiros, as contas ficam sempre exatas. A conversão para reais acontece só
 * na hora de mostrar na tela.
 */

const moneyFormatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

/**
 * Converte um valor decimal em centavos. Ex.: "129.90" → 12990, 5 → 500.
 * Usado nos mappers quando a API manda valores em reais.
 */
export function toCents(value: string | number): number {
  // Math.round corrige pequenas imprecisões da multiplicação (ex.: 1.15 * 100 = 114.99999...).
  return Math.round(Number(value) * 100)
}

/** Formata centavos como dinheiro. Ex.: 12990 → "R$ 129,90". */
export function formatMoney(cents: number): string {
  return moneyFormatter.format(cents / 100)
}

/**
 * Converte o que a pessoa digitou num campo de dinheiro em centavos.
 * Considera só os números: "R$ 1.234,56" → 123456. Campo vazio → 0.
 */
export function parseMoneyInput(text: string): number {
  const digits = text.replace(/\D/g, '')
  return digits === '' ? 0 : Number(digits)
}
