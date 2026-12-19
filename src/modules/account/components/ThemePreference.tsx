/**
 * Escolha do tema (claro, escuro ou igual ao sistema) em botões grandes, fáceis de tocar.
 */
import { cn } from '@/shared/lib/utils'
import { ThemeDarkIcon, ThemeLightIcon, ThemeSystemIcon, type AppIcon } from '@/shared/theme/icons'
import type { ThemeOption } from '../hooks/usePreferences'

const options: Array<{ value: ThemeOption; label: string; icon: AppIcon }> = [
  { value: 'light', label: 'Claro', icon: ThemeLightIcon },
  { value: 'dark', label: 'Escuro', icon: ThemeDarkIcon },
  { value: 'system', label: 'Do sistema', icon: ThemeSystemIcon },
]

interface ThemePreferenceProps {
  value: ThemeOption
  onChange: (option: ThemeOption) => void
}

/** Grupo de opções de tema (funciona como botões de rádio). */
export function ThemePreference({ value, onChange }: ThemePreferenceProps) {
  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-medium">Tema</legend>
      <div role="radiogroup" aria-label="Tema" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {options.map(({ value: optionValue, label, icon: Icon }) => {
          const selected = value === optionValue
          return (
            <button
              key={optionValue}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(optionValue)}
              className={cn(
                'flex h-16 items-center gap-3 rounded-lg border px-4 text-sm font-medium transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
                selected ? 'border-primary bg-accent text-accent-foreground' : 'hover:bg-muted',
              )}
            >
              <Icon className="size-5" />
              {label}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
