/**
 * Regra pura: transforma uma variação numérica em uma "tendência" para exibir.
 * Fica separada (sem React) para ser fácil de ler e de reaproveitar.
 */
import { formatPercent } from '@/shared/lib/format'

/** Tendência pronta para exibir. */
export interface Trend {
  /** Variação sem sinal, formatada (ex.: "8%"). */
  text: string
  direction: 'up' | 'down'
}

/**
 * @param change variação em fração (0.08 = subiu 8%; -0.03 = caiu 3%).
 * @returns texto e direção da tendência. Zero conta como "subiu" (estável).
 */
export function getTrend(change: number): Trend {
  return {
    text: formatPercent(Math.abs(change)),
    direction: change < 0 ? 'down' : 'up',
  }
}
