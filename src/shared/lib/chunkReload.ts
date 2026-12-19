/**
 * Recarregamento automático depois de um deploy.
 *
 * Cada página do app é baixada só quando a pessoa entra nela. Quando sai uma versão nova
 * (deploy), os arquivos antigos deixam de existir. Quem estava com o app aberto, ao trocar de
 * página, tenta baixar um arquivo antigo e recebe um erro. A solução é recarregar a página uma
 * vez, para pegar a versão nova. A marca no sessionStorage evita recarregar em loop.
 */

const RELOAD_MARK_KEY = 'chunk-reload-at'
/** Tempo mínimo entre dois recarregamentos automáticos (30 segundos). */
const MIN_INTERVAL_MS = 30_000

/** Confere se o erro é de "não consegui baixar uma parte do app". */
export function isChunkLoadError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error)
  return /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module/i.test(message)
}

/**
 * Recarrega a página se ainda não recarregou nos últimos 30 segundos.
 * @returns true se o recarregamento foi disparado.
 */
export function reloadOnceForChunkError(): boolean {
  const lastReload = Number(sessionStorage.getItem(RELOAD_MARK_KEY) ?? 0)
  if (Date.now() - lastReload < MIN_INTERVAL_MS) return false

  sessionStorage.setItem(RELOAD_MARK_KEY, String(Date.now()))
  window.location.reload()
  return true
}
