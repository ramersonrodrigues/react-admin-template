# Instruções para agentes

<!-- Versão do padrão usada neste projeto. O comando `/frontend-architect atualizar` lê esta linha. -->
frontend-standard: 1.0.0

## Antes de qualquer coisa

- **Leia `.devin/decisions.md`** antes de começar — é a memória do app (o que foi feito, decidido
  e o que está pendente). Ao terminar um trabalho, acrescente uma entrada curta.
- Trabalhe em **loop** como define a referência `loop-engineering.md` da skill: implementar,
  verificar com `npm run verify`, corrigir; e valide em navegador quando mexer em telas.

- Responda sempre em português do Brasil.
- Leia a skill `frontend-architect` e suas referências antes de criar ou alterar código:
  `references/architecture.md` define as regras, `references/conventions.md` o dia a dia
  e `references/module-recipe.md` a receita de módulo.
- Este repositório é o **template de referência oficial** do padrão. Mudanças aqui afetam
  todos os apps futuros — qualquer alteração na base compartilhada precisa estar alinhada
  com a skill (e vice-versa).

## Verificação obrigatória

Antes de considerar qualquer trabalho pronto, rode:

```bash
npm run verify
```

Ele executa lint, a barreira de arquitetura (`scripts/check-architecture.mjs`) e o build.
Na Vercel, o deploy só acontece se o `verify` passar.

## Erros comuns a evitar

- Não coloque regra de negócio em componentes (use hooks).
- Não use nomes de campos da API fora de `api/`, `mappers/` e `mock-server/`.
- Não acesse `localStorage` fora de `shared/session/authStorage.ts`.
- Não use cores fixas (`bg-blue-500` etc.) — use os tokens do tema.
- Datas sem hora: use `parseDateOnly`/`toDateOnlyString` de `shared/lib/dates.ts`.
  Dinheiro: sempre em centavos inteiros, formate só na exibição.
- O módulo `customers` é o exemplo vivo do padrão: imite-o ao criar módulos novos.

## API simulada

O `mock-server/` roda só em desenvolvimento. O contrato está em `mock-server/README.md`.
Usuários de demonstração: `admin@demo.com` / `admin123` e `viewer@demo.com` / `viewer123`.
