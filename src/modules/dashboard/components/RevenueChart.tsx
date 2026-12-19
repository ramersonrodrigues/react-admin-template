/**
 * Gráfico de área com o faturamento dos últimos meses.
 */
import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/shared/components/ui/chart'
import { formatMoney } from '@/shared/lib/money'
import type { MonthlyChartPoint } from '../hooks/useDashboard'

// Cor e nome da série (a cor vem do tema: --chart-1).
const chartConfig = {
  revenue: { label: 'Faturamento', color: 'var(--chart-1)' },
} satisfies ChartConfig

interface RevenueChartProps {
  data: MonthlyChartPoint[]
}

/** Cartão com o gráfico de faturamento por mês. */
export function RevenueChart({ data }: RevenueChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Faturamento</CardTitle>
        <CardDescription>Últimos {data.length} meses</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="aspect-auto h-64 w-full">
          <AreaChart data={data} margin={{ left: 8, right: 8 }} accessibilityLayer>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
            <ChartTooltip
              content={<ChartTooltipContent formatter={(value) => formatMoney(Math.round(Number(value) * 100))} />}
            />
            <Area
              dataKey="revenue"
              type="monotone"
              fill="var(--color-revenue)"
              fillOpacity={0.2}
              stroke="var(--color-revenue)"
              strokeWidth={2}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
