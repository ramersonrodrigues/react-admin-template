/**
 * Ajudantes de formatação de números para exibir na tela (padrão brasileiro).
 * Datas ficam em dates.ts e dinheiro em money.ts.
 */

/** Formata um número com separador de milhar. Ex.: 12345 → "12.345". */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat('pt-BR').format(value)
}

/** Formata uma fração como porcentagem. Ex.: 0.125 → "12,5%". */
export function formatPercent(fraction: number): string {
  return new Intl.NumberFormat('pt-BR', { style: 'percent', maximumFractionDigits: 1 }).format(fraction)
}

/** Pega as iniciais de um nome para mostrar no avatar. Ex.: "Ana Souza" → "AS". */
export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  const first = parts[0]?.[0] ?? ''
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? '') : ''
  return (first + last).toUpperCase()
}
