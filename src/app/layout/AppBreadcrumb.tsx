/**
 * Trilha de navegação ("Clientes / Editar"), montada a partir do handle.breadcrumb das rotas.
 * No celular mostra só o último item, para caber no cabeçalho.
 */
import { Fragment } from 'react'
import { Link, useMatches } from 'react-router'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/shared/components/ui/breadcrumb'
import type { RouteHandle } from '@/shared/types'

/** Trilha de navegação da página atual. */
export function AppBreadcrumb() {
  const matches = useMatches()

  // Só as rotas que têm um texto de breadcrumb.
  const crumbs = matches
    .filter((match) => (match.handle as RouteHandle | undefined)?.breadcrumb)
    .map((match) => ({ path: match.pathname, label: (match.handle as RouteHandle).breadcrumb as string }))

  if (crumbs.length === 0) return null

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1
          return (
            <Fragment key={crumb.path}>
              <BreadcrumbItem className={isLast ? undefined : 'hidden md:inline-flex'}>
                {isLast ? (
                  <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link to={crumb.path}>{crumb.label}</Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {!isLast && <BreadcrumbSeparator className="hidden md:block" />}
            </Fragment>
          )
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
