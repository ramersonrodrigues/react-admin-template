/**
 * VERIFICAÇÃO AUTOMÁTICA DA ARQUITETURA
 *
 * Confere, em todo o código de src/, as regras do padrão de frontend que dá para checar
 * lendo o texto dos arquivos. Roda no "npm run verify" e no build da Vercel:
 * se alguma regra for quebrada, o deploy NÃO acontece.
 *
 * Como ler o resultado: cada problema mostra o arquivo, a linha, a regra e como corrigir.
 *
 * Exceção pontual (use com muito cuidado): coloque na linha ANTERIOR um comentário
 *   // architecture-ignore: <motivo>
 * O motivo é obrigatório e o comando "revisar" do agente lista todas as exceções.
 *
 * Para criar uma regra nova, acrescente um item na lista "rules" abaixo.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

const ROOT = process.cwd()
const SRC = join(ROOT, 'src')

// ---------------------------------------------------------------------------
// Ajudantes
// ---------------------------------------------------------------------------

/** Lista todos os arquivos .ts e .tsx dentro de uma pasta (e subpastas). */
function listSourceFiles(folder) {
  const files = []
  for (const name of readdirSync(folder)) {
    const fullPath = join(folder, name)
    if (statSync(fullPath).isDirectory()) files.push(...listSourceFiles(fullPath))
    else if (/\.(ts|tsx)$/.test(name)) files.push(fullPath)
  }
  return files
}

/** Caminho relativo ao projeto, sempre com "/" (igual no Windows e no Linux). */
const toRelative = (fullPath) => relative(ROOT, fullPath).split(sep).join('/')

/** Linha que é só comentário (não deve ser conferida pelas regras de código). */
const isCommentLine = (line) => /^\s*(\/\/|\/\*|\*)/.test(line)

/** Componentes gerados pelo shadcn/ui: não seguem nossas regras de estilo. */
const isGeneratedUi = (file) => file.startsWith('src/shared/components/ui/')

// ---------------------------------------------------------------------------
// Regras
// Cada regra diz: em quais arquivos olhar (files), o que procurar (pattern ou check)
// e como corrigir (fix).
// ---------------------------------------------------------------------------

const rules = [
  {
    id: 'shared-imports-module',
    description: 'shared/ não pode importar de modules/ nem de app/',
    fix: 'Mova o código necessário para shared/ ou inverta a dependência.',
    files: (file) => file.startsWith('src/shared/'),
    pattern: /from ['"]@\/(modules|app)\//,
  },
  {
    id: 'module-internal-import',
    description: 'Um módulo só pode ser usado pelo index.ts dele',
    fix: "Importe de '@/modules/<modulo>' (o index.ts) e exporte lá o que for preciso.",
    files: (file) => file.startsWith('src/'),
    check: (line, file) => {
      const match = /from ['"]@\/modules\/([^/'"]+)\/[^'"]+['"]/.exec(line)
      // Importar arquivos internos do PRÓPRIO módulo é permitido.
      return Boolean(match) && !file.startsWith(`src/modules/${match[1]}/`)
    },
  },
  {
    id: 'ui-calls-api',
    description: 'Componentes não chamam API nem têm regra de negócio',
    fix: 'Leve a chamada/regra para um hook do módulo (hooks/) e passe dados e funções por props.',
    files: (file) =>
      /^src\/modules\/[^/]+\/components\//.test(file) || (file.startsWith('src/shared/components/') && !isGeneratedUi(file)),
    pattern: /use\w+(Query|Mutation)\(|\btoast\.|\.unwrap\(|from ['"]\.\.\/(api|mappers)\/|\.dto['"]/,
  },
  {
    id: 'page-logic',
    description: 'Páginas só juntam hooks e componentes (sem lógica)',
    fix: 'Mova try/catch, chamadas à API e transformações para o hook da tela.',
    files: (file) => /^src\/modules\/[^/]+\/pages\//.test(file),
    pattern: /\btry\s*\{|\.unwrap\(|use\w+(Query|Mutation)\(|from ['"]\.\.\/(api|mappers)\/|\.dto['"]/,
  },
  {
    id: 'dto-leak',
    description: 'DTO (formato da API) só pode ser usado em api/ e mappers/',
    fix: 'Use o Model do módulo; a conversão DTO ⇄ Model fica no mapper.',
    files: (file) => file.startsWith('src/') && !/\/(api|mappers)\//.test(file) && !file.endsWith('.dto.ts'),
    pattern: /from ['"][^'"]*\.dto['"]/,
  },
  {
    id: 'raw-http',
    description: 'Chamadas HTTP só pelo RTK Query',
    fix: 'Crie um endpoint com baseApi.injectEndpoints no api/ do módulo.',
    files: (file) => file.startsWith('src/') && !file.startsWith('src/shared/api/'),
    pattern: /\bfetch\(|\baxios\b|XMLHttpRequest/,
  },
  {
    id: 'env-access',
    description: 'Variáveis de ambiente só em shared/config/env.ts',
    fix: "Leia a configuração de '@/shared/config/env' (e valide a variável nova lá).",
    files: (file) => file.startsWith('src/') && file !== 'src/shared/config/env.ts',
    pattern: /import\.meta\.env/,
  },
  {
    id: 'storage-access',
    description: 'localStorage/sessionStorage só em authStorage.ts (sessão), chunkReload.ts e ThemeProvider.tsx (tema)',
    fix: "Use as funções de '@/shared/session' para a sessão; não guarde outros dados sensíveis no navegador.",
    files: (file) =>
      file.startsWith('src/') &&
      !['src/shared/session/authStorage.ts', 'src/shared/lib/chunkReload.ts', 'src/shared/theme/ThemeProvider.tsx'].includes(file),
    pattern: /\b(localStorage|sessionStorage)\b/,
  },
  {
    id: 'hardcoded-color',
    description: 'Cores só pelo tema (shared/theme)',
    fix: 'Use classes do tema (bg-primary, text-muted-foreground, text-destructive...) ou crie um token em theme.css.',
    files: (file) => /\.tsx$/.test(file) && !file.startsWith('src/shared/theme/') && !isGeneratedUi(file),
    pattern:
      /\b(bg|text|border|ring|fill|stroke|from|to|via|outline|decoration|divide|shadow)-(red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone)-\d{2,3}\b|\b(bg|text|border)-(white|black)\b|#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(|style=\{\{\s*color/,
  },
  {
    id: 'icon-import',
    description: 'Ícones só pelo registro (shared/theme/icons.ts)',
    fix: "Importe de '@/shared/theme/icons' (adicione lá o ícone com um nome que diga o que ele significa).",
    files: (file) => file.startsWith('src/') && file !== 'src/shared/theme/icons.ts' && !isGeneratedUi(file),
    pattern: /from ['"]lucide-react['"]/,
  },
  {
    id: 'unsafe-html',
    description: 'Proibido dangerouslySetInnerHTML (risco de XSS)',
    fix: 'Renderize como texto. Se for inevitável, sanitize com DOMPurify e registre uma exceção com motivo.',
    files: (file) => file.startsWith('src/'),
    pattern: /dangerouslySetInnerHTML/,
  },
  {
    id: 'no-any',
    description: 'Proibido usar o tipo any',
    fix: 'Use o tipo correto ou "unknown" e confira o valor antes de usar.',
    files: (file) => file.startsWith('src/') && !isGeneratedUi(file),
    pattern: /:\s*any\b|\bas any\b|<any>/,
  },
  {
    id: 'date-from-text',
    description: 'Datas só pelos ajudantes de shared/lib/dates.ts',
    fix: 'Use parseDateTime (data e hora) ou parseDateOnly (só data). new Date() sem argumento é permitido.',
    files: (file) => file.startsWith('src/') && file !== 'src/shared/lib/dates.ts',
    pattern: /new Date\(\s*[^)\s]/,
  },
  {
    id: 'internal-anchor',
    description: 'Navegação interna pelo React Router',
    fix: 'Use <Link to="..."> ou <NavLink to="..."> em vez de <a href="/...">.',
    files: (file) => file.endsWith('.tsx'),
    pattern: /<a\s[^>]*href=["']\//,
  },
  {
    id: 'router-data-apis',
    description: 'Dados só pelo RTK Query (sem loader/action nas rotas)',
    fix: 'Busque os dados no hook da tela com RTK Query.',
    files: (file) => file.endsWith('/routes.tsx') || file === 'src/app/router.tsx',
    pattern: /\b(loader|action)\s*:/,
  },
  {
    id: 'mock-import',
    description: 'O front não pode conhecer a API simulada',
    fix: 'Remova o import. O front só conhece a API pelo VITE_API_URL.',
    files: (file) => file.startsWith('src/'),
    pattern: /from ['"][^'"]*(mock-server|json-server)[^'"]*['"]/,
  },
  {
    id: 'console-log',
    description: 'Sem console.log esquecido',
    fix: 'Remova o console.log (nunca registre tokens ou dados pessoais).',
    files: (file) => file.startsWith('src/'),
    pattern: /console\.log\(/,
  },
]

/** Regras que olham o arquivo inteiro (e não linha por linha). */
const fileRules = [
  {
    id: 'file-header',
    description: 'Todo arquivo começa com um comentário explicando para que serve',
    fix: 'Adicione no topo um comentário /** ... */ curto, em português simples.',
    files: (file) => file.startsWith('src/') && !isGeneratedUi(file) && !file.endsWith('.d.ts'),
    check: (content) => {
      const firstLine = content.split('\n').find((line) => line.trim() !== '') ?? ''
      return !/^\s*(\/\*\*|\/\*|\/\/)/.test(firstLine)
    },
  },
]

/** Regras sobre o package.json. */
function checkPackageJson() {
  const problems = []
  const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'))
  const dependencies = { ...pkg.dependencies, ...pkg.devDependencies }
  const forbidden = ['axios', 'formik', 'yup', 'styled-components', '@emotion/react', 'msw']

  for (const name of Object.keys(dependencies)) {
    if (forbidden.includes(name) || name.startsWith('@mui/') || name.startsWith('@mantine/')) {
      problems.push({ file: 'package.json', line: 1, text: name, rule: 'forbidden-libs', description: 'Biblioteca fora do padrão', fix: `Remova "${name}" e use a alternativa do padrão.` })
    }
  }

  // TanStack Table precisa ficar na versão 8 (a 9 mudou a API).
  const tableVersion = dependencies['@tanstack/react-table']
  if (tableVersion && !/^[\^~]?8\./.test(tableVersion)) {
    problems.push({ file: 'package.json', line: 1, text: tableVersion, rule: 'forbidden-libs', description: 'TanStack Table deve ficar na v8', fix: 'Instale @tanstack/react-table@8.' })
  }
  return problems
}

// ---------------------------------------------------------------------------
// Execução
// ---------------------------------------------------------------------------

const problems = []

for (const fullPath of listSourceFiles(SRC)) {
  const file = toRelative(fullPath)
  const content = readFileSync(fullPath, 'utf8')
  const lines = content.split('\n')

  for (const rule of fileRules) {
    if (rule.files(file) && rule.check(content)) {
      problems.push({ file, line: 1, text: lines[0] ?? '', rule: rule.id, description: rule.description, fix: rule.fix })
    }
  }

  lines.forEach((line, index) => {
    if (isCommentLine(line)) return
    // Exceção pontual: a linha anterior pede para ignorar, com motivo.
    if (/architecture-ignore:\s*\S/.test(lines[index - 1] ?? '')) return

    for (const rule of rules) {
      if (!rule.files(file)) continue
      const broken = rule.check ? rule.check(line, file) : rule.pattern.test(line)
      if (broken) problems.push({ file, line: index + 1, text: line.trim(), rule: rule.id, description: rule.description, fix: rule.fix })
    }
  })
}

problems.push(...checkPackageJson())

if (problems.length === 0) {
  console.log('✔ Arquitetura OK: nenhuma regra violada.')
  process.exit(0)
}

console.error(`✖ ${problems.length} problema(s) de arquitetura encontrado(s):\n`)
for (const problem of problems) {
  console.error(`  ${problem.file}:${problem.line}  [${problem.rule}] ${problem.description}`)
  console.error(`    → ${problem.text.slice(0, 120)}`)
  console.error(`    Como corrigir: ${problem.fix}\n`)
}
process.exit(1)
