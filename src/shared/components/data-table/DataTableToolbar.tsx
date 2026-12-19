/**
 * Barra acima da tabela com o campo de busca.
 * A busca só é enviada 300 ms depois que a pessoa para de digitar.
 */
import { useEffect, useState } from 'react'
import { Input } from '@/shared/components/ui/input'
import { useDebounce } from '@/shared/hooks/useDebounce'
import { SearchIcon } from '@/shared/theme/icons'

interface DataTableToolbarProps {
  search: string
  onSearchChange: (search: string) => void
  placeholder?: string
}

/** Campo de busca da listagem. */
export function DataTableToolbar({ search, onSearchChange, placeholder = 'Buscar' }: DataTableToolbarProps) {
  // Texto digitado agora (atualiza a cada tecla) e texto "estável" (atualiza após a pausa).
  const [text, setText] = useState(search)
  const debouncedText = useDebounce(text)

  // Quando a pessoa para de digitar, avisa quem usa o componente.
  useEffect(() => {
    if (debouncedText !== search) onSearchChange(debouncedText)
  }, [debouncedText, search, onSearchChange])

  return (
    <div className="relative w-full sm:max-w-sm">
      <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="search"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="pl-9"
      />
    </div>
  )
}
