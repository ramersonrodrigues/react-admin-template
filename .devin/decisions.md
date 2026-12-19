# Memória de decisões — react-admin-template

Registro do que foi feito, tentado, decidido e do que ficou pendente.
Leia este arquivo antes de trabalhar no app; acrescente uma entrada ao final de cada loop.

## 2026-12-18 — nascimento do template
- sucesso: template criado do zero como implementação de referência do padrão frontend v1.0.0.
- módulos: auth, dashboard, account, customers (exemplo vivo de CRUD).
- verify verde (lint + check-architecture + build); Lighthouse a11y 100, best-practices 100.
- problemas encontrados no navegador e corrigidos: redirect pós-login, datas no cache do Redux,
  rótulos em inglês do shadcn, nome acessível do botão do avatar, título de busca vazia.
- decisão: autenticação em JSON no localStorage (sem cookies), access 15min + refresh com rotação.
- pendência: publicar no GitHub e criar tag v1.0.0 (aguardando confirmação do usuário).

## 2026-12-19 — engenharia de loop adotada
- decisão: todo comando roda como loop com verificador subagente separado (ver referência
  loop-engineering.md da skill frontend-architect). Este arquivo passa a ser a memória oficial.

## 2026-01 — Publicação

Template publicado em `github.com/ramersonrodrigues/react-admin-template` (público,
marcado como repositório-template do GitHub) com a tag `v1.0.0`. As skills globais
foram publicadas em `github.com/ramersonrodrigues/devin-skills` (público), também
com tag `v1.0.0` — as duas tags sobem juntas quando o padrão evolui.
