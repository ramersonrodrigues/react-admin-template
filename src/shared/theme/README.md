# Tema do app

Tudo que define a aparência "de marca" do app fica nesta pasta. Para mudar a identidade visual,
não é preciso mexer em nenhum componente.

| Quero mudar… | Onde |
|---|---|
| Cores (marca, fundo, textos, status, gráficos) | `theme.css` → variáveis em `:root` (claro) e `.dark` (escuro) |
| Arredondamento das bordas | `theme.css` → `--radius` |
| Fonte | instalar `@fontsource-variable/<fonte>`, trocar o `@import` e `--font-sans` em `theme.css` |
| Ícones | `icons.ts` → trocar o ícone exportado com aquele nome |

## Regras

- Componentes usam **só** classes do tema: `bg-primary`, `text-muted-foreground`, `border-border`,
  `bg-success`, `text-destructive`, `rounded-lg`…
- Nunca usar cores fixas (`bg-blue-500`, `#ffffff`, `rgb(...)`) fora desta pasta — o
  `npm run check:architecture` acusa.
- Precisa de uma cor nova? Crie a variável aqui (nos dois modos) e ligue no bloco `@theme inline`.
- Ao trocar cores, confira o contraste: texto normal precisa de pelo menos 4.5:1 com o fundo.
