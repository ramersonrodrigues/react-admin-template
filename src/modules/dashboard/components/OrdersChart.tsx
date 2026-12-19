/**
 * Gráfico de barras com a quantidade de pedidos dos últimos meses.
 */
import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/shared/components/ui/chart'
import type { MonthlyChartPoint } from '../hooks/useDashboard'

// Cor e nome da série (a cor vem do tema: --chart-2).
const chartConfig = {
  orders: { label: 'Pedidos', color: 'var(--chart-2)' },
} satisfies ChartConfig

interface OrdersChartProps {
  data: MonthlyChartPoint[]
}

/** Cartão com o gráfico de pedidos por mês. */
export function OrdersChart({ data }: OrdersChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Pedidos</CardTitle>
        <CardDescription>Últimos {data.length} meses</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="aspect-auto h-64 w-full">
          <BarChart data={data} accessibilityLayer>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="orders" fill="var(--color-orders)" radius={6} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
