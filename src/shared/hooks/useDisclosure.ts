/**
 * Hook para controlar algo que abre e fecha (diálogo, gaveta, menu).
 */
import { useCallback, useState } from 'react'

/** @param initiallyOpen se começa aberto (padrão: fechado). */
export function useDisclosure(initiallyOpen = false) {
  const [isOpen, setIsOpen] = useState(initiallyOpen)

  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])
  const toggle = useCallback(() => setIsOpen((current) => !current), [])

  return { isOpen, open, close, toggle, setIsOpen }
}
