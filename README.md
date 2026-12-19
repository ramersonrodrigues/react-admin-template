# react-admin-template

Template de referência do **padrão de frontend v1.0.0** (skill `frontend-architect`):
painéis administrativos em React + Vite + TypeScript, mobile-first, com autenticação,
tema claro/escuro e um CRUD completo de exemplo.

## Início rápido

```bash
npm install
npm run dev        # sobe o front (5173) e a API simulada (3333) juntos
```

Abra http://localhost:5173 e entre com um usuário de demonstração:

| E-mail           | Senha      | Papel    |
| ---------------- | ---------- | -------- |
| `admin@demo.com` | `admin123` | admin    |
| `viewer@demo.com`| `viewer123`| visitante (só leitura) |

## Scripts

| Comando                      | O que faz                                                        |
| ---------------------------- | ---------------------------------------------------------------- |
| `npm run dev`                | Front + API simulada juntos                                      |
| `npm run dev:web`            | Só o front (aponte `VITE_API_URL` para uma API real no `.env`)   |
| `npm run mock`               | Só a API simulada (json-server, porta 3333)                      |
| `npm run mock:seed`          | Recria o `mock-server/db.json` com dados de demonstração         |
| `npm run lint`               | Oxlint                                                           |
| `npm run check:architecture` | Barreira de arquitetura (18 regras do padrão)                    |
| `npm run build`              | Typecheck + build de produção                                    |
| `npm run verify`             | lint + arquitetura + build — é o que a Vercel roda no deploy     |
| `npm run format`             | Prettier                                                         |

## Estrutura

```
src/
├── app/            # composição: store, router, layouts, registro de módulos
├── shared/         # tema, sessão, api base, componentes e utilitários reutilizáveis
└── modules/        # auth, dashboard, account, customers (exemplo de CRUD)
mock-server/        # API simulada (só desenvolvimento, nunca vai para produção)
scripts/            # check-architecture.mjs — a barreira de deploy
```

## Como usar este template

Este repositório é o molde oficial. Novos apps são criados pela skill
`frontend-architect` (`/frontend-architect novo-app <nome>`), que copia este
template e ajusta nome, cores e módulos. Para criar um módulo novo dentro de um
app, use `/frontend-architect modulo <nome>` — ele copia o módulo `customers`
como modelo.

## Trocar a API simulada pela real

1. No `.env.local`, aponte `VITE_API_URL` para a API real.
2. Rode `npm run dev:web` (sem o mock).
3. O contrato esperado da API está em `mock-server/README.md` — o backend real
   deve responder nos mesmos formatos (login, refresh com rotação, paginação,
   erro 422 por campo).

## Regras principais (resumo)

- Componentes não chamam API e não contêm regra de negócio — isso fica nos hooks.
- Dados da API só entram na tela depois de passar pelo mapper (DTO → Model).
- Cores, fontes e ícones vêm sempre do tema (`src/shared/theme`).
- `localStorage` só é acessado por `shared/session/authStorage.ts`.
- `import.meta.env` só é lido em `shared/config/env.ts`.
- Mobile-first: escreva o layout do celular primeiro.

A referência completa está na skill `frontend-architect`
(`references/architecture.md`). Se algo aqui divergir dela, a skill manda.
