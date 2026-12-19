/**
 * Skeletons: "esqueletos" cinzas no formato do conteúdo, mostrados enquanto os dados carregam.
 * Eles imitam o layout final (inclusive no celular), para a tela não "pular" quando os dados chegam.
 */
import { Card, CardContent, CardHeader } from '@/shared/components/ui/card'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { SkeletonRegion } from './SkeletonRegion'

/** Cria uma lista [0, 1, 2, ...] com a quantidade pedida (para repetir blocos). */
function range(count: number): number[] {
  return Array.from({ length: count }, (_, index) => index)
}

/** Skeleton de uma tabela (usado a partir de telas médias). */
export function TableSkeleton({ rows = 5, columns = 4 }: { rows?: number; columns?: number }) {
  return (
    <SkeletonRegion className="overflow-hidden rounded-lg border">
      <div className="flex gap-4 border-b bg-muted/50 px-4 py-3">
        {range(columns).map((column) => (
          <Skeleton key={column} className="h-4 flex-1" />
        ))}
      </div>
      {range(rows).map((row) => (
        <div key={row} className="flex gap-4 border-b px-4 py-4 last:border-b-0">
          {range(columns).map((column) => (
            <Skeleton key={column} className="h-4 flex-1" />
          ))}
        </div>
      ))}
    </SkeletonRegion>
  )
}

/** Skeleton de uma lista de cartões (usado no celular). */
export function CardListSkeleton({ count = 4 }: { count?: number }) {
  return (
    <SkeletonRegion className="space-y-3">
      {range(count).map((item) => (
        <Card key={item}>
          <CardContent className="space-y-3">
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-6 w-20 rounded-full" />
          </CardContent>
        </Card>
      ))}
    </SkeletonRegion>
  )
}

/** Skeleton de um formulário. */
export function FormSkeleton({ fields = 4 }: { fields?: number }) {
  return (
    <SkeletonRegion className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {range(fields).map((field) => (
          <div key={field} className="space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-11 w-full md:h-8" />
          </div>
        ))}
      </div>
      <div className="flex justify-end">
        <Skeleton className="h-11 w-full sm:w-32 md:h-8" />
      </div>
    </SkeletonRegion>
  )
}

/** Skeleton dos cartões de indicadores do painel. */
export function StatCardsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <SkeletonRegion className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {range(count).map((card) => (
        <Card key={card}>
          <CardHeader>
            <Skeleton className="h-4 w-28" />
          </CardHeader>
          <CardContent className="space-y-2">
            <Skeleton className="h-7 w-32" />
            <Skeleton className="h-3 w-40" />
          </CardContent>
        </Card>
      ))}
    </SkeletonRegion>
  )
}

/** Skeleton de um gráfico. */
export function ChartSkeleton() {
  return (
    <SkeletonRegion>
      <Card>
        <CardHeader className="space-y-2">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-4 w-56" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-64 w-full" />
        </CardContent>
      </Card>
    </SkeletonRegion>
  )
}

/** Skeleton de uma página inteira (título + conteúdo). */
export function PageSkeleton() {
  return (
    <SkeletonRegion className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-72 max-w-full" />
      </div>
      <Skeleton className="h-64 w-full" />
    </SkeletonRegion>
  )
}
