# API simulada (mock-server)

API de mentira, feita com **json-server 0.17.4**, para o front funcionar enquanto o backend real
não existe. **Só roda em desenvolvimento** e não vai para produção.

## Como usar

| Comando | O que faz |
|---|---|
| `npm run dev` | Sobe a API simulada (porta 3333) **e** o front juntos |
| `npm run mock` | Sobe só a API simulada |
| `npm run mock:seed` | Recria os dados de exemplo (apaga as alterações feitas) |

Usuários de demonstração:

| E-mail | Senha | Permissões |
|---|---|---|
| `admin@demo.com` | `admin123` | todas |
| `viewer@demo.com` | `viewer123` | só ver clientes |

Variáveis opcionais: `MOCK_PORT` (porta, padrão 3333), `MOCK_DELAY` (atraso em ms, padrão 300) e
`MOCK_ACCESS_TTL` (validade do token em segundos, padrão 900 — use `20` para testar a renovação automática).

## O que ela imita

- Login com token de acesso (15 min) e refresh token de uso único (rotação e detecção de reuso).
- Listas paginadas: `GET /customers?page=1&perPage=10&search=ana&sort=full_name&order=asc` → `{ data, meta }`.
- Validações com erro **422**: `{ message, errors: { campo: 'mensagem' } }` (ex.: e-mail duplicado).
- Rotas protegidas: sem `Authorization: Bearer <token>` válido → **401**.
- Atraso de 300 ms em todas as respostas.

Nomes de campo: os recursos (`customers`, `account`, `dashboard`) usam `snake_case`; o contrato de
autenticação (`/auth/*`) usa `camelCase` — exatamente como definido no padrão.

## Trocar pela API real

1. Aponte `VITE_API_URL` para a API real (`.env.development` ou `.env.local`).
2. Use `npm run dev:web` (ou troque o script `dev` por `vite`).
3. Se algum campo da API real for diferente, ajuste só `types/*.dto.ts` e `mappers/` do módulo.
4. Quando não precisar mais: apague esta pasta, remova `json-server` e `concurrently` das
   `devDependencies` e os scripts `mock*` do `package.json`.
