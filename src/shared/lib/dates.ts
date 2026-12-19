/**
 * Ajudantes de datas.
 *
 * Existem dois tipos de data vindos da API, e eles precisam de cuidados diferentes:
 * - DATA E HORA (ex.: "2026-12-18T14:30:00Z"): um momento exato. Use parseDateTime.
 * - SÓ DATA (ex.: "2026-12-18", um aniversário): um dia do calendário, sem hora. Use parseDateOnly.
 *
 * Por que isso importa: new Date("2026-12-18") entende "meia-noite em Londres (UTC)". No Brasil
 * isso ainda é dia 17 à noite, então a data apareceria UM DIA ANTES. Por isso, no app inteiro,
 * datas são criadas apenas pelas funções deste arquivo.
 */

const LOCALE = 'pt-BR'

/** Converte data e hora da API (texto ISO 8601) em Date. */
export function parseDateTime(isoText: string): Date {
  return new Date(isoText)
}

/**
 * Converte "AAAA-MM-DD" em Date no fuso do usuário (meia-noite local), sem mudar o dia.
 * @throws Error se o texto não estiver no formato esperado.
 */
export function parseDateOnly(dateText: string): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateText)
  if (!match) throw new Error(`Data inválida: "${dateText}". Formato esperado: AAAA-MM-DD.`)

  const [, year, month, day] = match
  // O mês no JavaScript começa em 0 (janeiro = 0), por isso o "- 1".
  return new Date(Number(year), Number(month) - 1, Number(day))
}

/** Converte um Date em "AAAA-MM-DD" usando o dia do calendário do usuário (para enviar à API). */
export function toDateOnlyString(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/** Formata só a data. Ex.: 18/12/2026 */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat(LOCALE).format(date)
}

/** Formata data e hora. Ex.: 18/12/2026, 14:30 */
export function formatDateTime(date: Date): string {
  return new Intl.DateTimeFormat(LOCALE, { dateStyle: 'short', timeStyle: 'short' }).format(date)
}

/** Formata o mês abreviado. Ex.: "dez." */
export function formatMonthShort(date: Date): string {
  return new Intl.DateTimeFormat(LOCALE, { month: 'short' }).format(date)
}

/** Formata a distância até hoje, em palavras. Ex.: "há 3 dias", "em 2 horas". */
export function formatRelative(date: Date, now: Date = new Date()): string {
  const formatter = new Intl.RelativeTimeFormat(LOCALE, { numeric: 'auto' })
  const diffInSeconds = Math.round((date.getTime() - now.getTime()) / 1000)

  // Escolhe a maior unidade que faz sentido (anos, meses, dias...).
  const units: Array<[Intl.RelativeTimeFormatUnit, number]> = [
    ['year', 60 * 60 * 24 * 365],
    ['month', 60 * 60 * 24 * 30],
    ['day', 60 * 60 * 24],
    ['hour', 60 * 60],
    ['minute', 60],
  ]
  for (const [unit, secondsInUnit] of units) {
    if (Math.abs(diffInSeconds) >= secondsInUnit) {
      return formatter.format(Math.round(diffInSeconds / secondsInUnit), unit)
    }
  }
  return formatter.format(diffInSeconds, 'second')
}
