/**
 * Cartão de indicador do painel (ex.: "Faturamento do mês: R$ 12.300,00 ↑ 8%").
 */
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { cn } from '@/shared/lib/utils'
import { TrendDownIcon, TrendUpIcon, type AppIcon } from '@/shared/theme/icons'

interface StatCardProps {
  label: string
  /** Valor já formatado para exibir (ex.: "R$ 12.300,00"). */
  value: string
  icon: AppIcon
  /** Variação em relação ao período anterior (ex.: { text: '8%', direction: 'up' }). */
  trend?: { text: string; direction: 'up' | 'down' }
  /** Texto pequeno de apoio (ex.: "em relação ao mês passado"). */
  hint?: string
}

/** Mostra um número importante com ícone e tendência. */
export function StatCard({ label, value, icon: Icon, trend, hint }: StatCardProps) {
  const TrendIcon = trend?.direction === 'down' ? TrendDownIcon : TrendUpIcon

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
        <Icon className="size-4 text-muted-foreground" />
      </CardHeader>
      <CardContent className="space-y-1">
        <p className="text-2xl font-semibold tracking-tight">{value}</p>
        {(trend || hint) && (
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            {trend && (
              // A tendência tem ícone + texto, não só cor (acessibilidade).
              <span className={cn('inline-flex items-center gap-0.5 font-medium', trend.direction === 'up' ? 'text-success' : 'text-destructive')}>
                <TrendIcon className="size-3" />
                {trend.direction === 'up' ? '+' : '-'}
                {trend.text}
              </span>
            )}
            {hint}
          </p>
        )}
      </CardContent>
    </Card>
  )
}
