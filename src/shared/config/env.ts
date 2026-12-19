/**
 * Variáveis de ambiente do app.
 *
 * Este é o ÚNICO arquivo que lê import.meta.env. Ele confere (valida) cada variável assim que o
 * app abre: se faltar alguma ou estiver errada, o app para com uma mensagem clara, em vez de
 * quebrar de um jeito estranho mais tarde.
 *
 * Atenção: tudo que começa com VITE_ vai parar no navegador e qualquer pessoa pode ver.
 * Nunca coloque senhas ou chaves secretas aqui.
 */
import { z } from 'zod'

/** Regras de cada variável de ambiente. */
const envSchema = z.object({
  VITE_API_URL: z.url('VITE_API_URL precisa ser uma URL completa, ex.: http://localhost:3333'),
})

const result = envSchema.safeParse(import.meta.env)

if (!result.success) {
  // Mostra exatamente quais variáveis estão erradas, para facilitar a correção.
  const problems = result.error.issues.map((issue) => `- ${issue.path.join('.')}: ${issue.message}`).join('\n')
  throw new Error(`Variáveis de ambiente inválidas. Confira o arquivo .env:\n${problems}`)
}

/** Configurações do ambiente, já validadas e com nomes amigáveis. */
export const env = {
  /** Endereço da API, sem a barra no final. */
  apiUrl: result.data.VITE_API_URL.replace(/\/$/, ''),
  /** Verdadeiro quando o app está rodando em modo de desenvolvimento (npm run dev). */
  isDevelopment: import.meta.env.DEV,
}
