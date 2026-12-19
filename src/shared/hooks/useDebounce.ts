/**
 * Hook que "espera a pessoa parar de digitar".
 * Ex.: na busca, só pesquisa 300 ms depois da última tecla, em vez de a cada letra.
 */
import { useEffect, useState } from 'react'

/**
 * @param value valor que muda com frequência (ex.: texto da busca).
 * @param delayMs quanto tempo esperar sem mudanças (padrão: 300 ms).
 * @returns o valor, atualizado só depois da pausa.
 */
export function useDebounce<TValue>(value: TValue, delayMs = 300): TValue {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delayMs)
    // Se o valor mudar antes do tempo acabar, cancelamos a espera anterior.
    return () => clearTimeout(timer)
  }, [value, delayMs])

  return debouncedValue
}
