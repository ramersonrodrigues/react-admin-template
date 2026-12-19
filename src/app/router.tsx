/**
 * Árvore de rotas do app.
 *
 * Usa os recursos do React Router em vez de reinventá-los:
 * - layouts são rotas sem "path" que mostram a página filha no <Outlet />;
 * - os guardas (login e permissão) também são rotas de layout;
 * - "*" é a página 404; "errorElement" mostra uma tela amigável se algo quebrar;
 * - "hydrateFallbackElement" aparece na primeira abertura enquanto a primeira página é baixada.
 */
import { createBrowserRouter, Navigate } from 'react-router'
import { authPublicRoutes, PublicOnlyRoute, RequireAuth } from '@/modules/auth'
import { AdminLayout } from './layout/AdminLayout'
import { AuthLayout } from './layout/AuthLayout'
import { RootLayout } from './layout/RootLayout'
import { modules } from './modules'
import { AppSplash } from './pages/AppSplash'
import { NotFoundPage } from './pages/NotFoundPage'
import { RouteErrorPage } from './pages/RouteErrorPage'

export const router = createBrowserRouter([
  {
    // Raiz de tudo: barra de progresso, título da aba e restauração da rolagem.
    element: <RootLayout />,
    // Qualquer erro inesperado (inclusive ao desenhar uma página) cai aqui.
    errorElement: <RouteErrorPage />,
    // Mostrado na primeira abertura do app, enquanto a primeira página é baixada.
    hydrateFallbackElement: <AppSplash />,
    children: [
      {
        // Páginas públicas (login, esqueci a senha) com layout próprio.
        // Quem já está logado é mandado para o painel.
        element: <PublicOnlyRoute />,
        children: [{ element: <AuthLayout />, children: authPublicRoutes }],
      },
      {
        // Tudo daqui para baixo exige login.
        element: <RequireAuth />,
        children: [
          {
            // Layout do painel: menu lateral + cabeçalho + a página no <Outlet />.
            element: <AdminLayout />,
            // Erro numa página mostra a tela de erro DENTRO do layout (o menu continua disponível).
            errorElement: <RouteErrorPage />,
            children: [
              { index: true, element: <Navigate to="/dashboard" replace /> },
              ...modules.flatMap((module) => module.routes),
              // 404: qualquer endereço que não existe, mostrado dentro do layout.
              { path: '*', handle: { title: 'Página não encontrada' }, element: <NotFoundPage /> },
            ],
          },
        ],
      },
    ],
  },
])
