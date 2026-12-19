/**
 * Tela da primeira abertura do app, mostrada enquanto a primeira página é baixada.
 * Imita o layout do painel com skeletons, para a troca ser suave.
 */
import { PageSkeleton } from '@/shared/components/skeletons'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { appConfig } from '@/shared/config/app'

/** Esqueleto do layout com o nome do app. */
export function AppSplash() {
  return (
    <div className="flex min-h-svh">
      <aside className="hidden w-64 shrink-0 flex-col gap-3 border-r p-4 md:flex">
        <span className="mb-4 font-heading font-semibold">{appConfig.name}</span>
        <Skeleton className="h-9 w-full" />
        <Skeleton className="h-9 w-full" />
        <Skeleton className="h-9 w-3/4" />
      </aside>
      <div className="flex-1">
        <div className="flex h-14 items-center border-b px-4">
          <span className="font-heading font-semibold md:hidden">{appConfig.name}</span>
        </div>
        <div className="p-4 md:p-6">
          <PageSkeleton />
        </div>
      </div>
    </div>
  )
}
