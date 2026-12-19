/**
 * Autenticação da API simulada: login, renovação de token (refresh), logout e "esqueci a senha".
 *
 * Segue o mesmo contrato que a API real deve seguir:
 * - token de acesso curto (15 minutos por padrão);
 * - refresh token de uso único: a cada renovação, um par NOVO é entregue (rotação);
 * - se um refresh token já usado for usado de novo, todas as sessões do usuário são encerradas
 *   (sinal de que o token pode ter sido roubado).
 *
 * Os tokens ficam só na memória: reiniciar a API simulada desloga todo mundo.
 */
const crypto = require('node:crypto')

/** Validade do token de acesso, em segundos. Use MOCK_ACCESS_TTL=20 para testar a renovação. */
const ACCESS_TTL_SECONDS = Number(process.env.MOCK_ACCESS_TTL) || 15 * 60

/** token de acesso → { userId, expiresAt } */
const accessTokens = new Map()
/** refresh token → { userId, used } */
const refreshTokens = new Map()

/** Cria um par novo de tokens para o usuário. */
function issueTokens(userId) {
  const accessToken = `mock-access-${crypto.randomUUID()}`
  const refreshToken = `mock-refresh-${crypto.randomUUID()}`
  accessTokens.set(accessToken, { userId, expiresAt: Date.now() + ACCESS_TTL_SECONDS * 1000 })
  refreshTokens.set(refreshToken, { userId, used: false })
  return { accessToken, refreshToken, expiresIn: ACCESS_TTL_SECONDS }
}

/** Encerra todas as sessões de um usuário. */
function revokeAllForUser(userId) {
  for (const [token, data] of accessTokens) if (data.userId === userId) accessTokens.delete(token)
  for (const [token, data] of refreshTokens) if (data.userId === userId) refreshTokens.delete(token)
}

/** Usuário no formato da resposta de login (contrato de auth: camelCase, sem senha). */
function toAuthUser(user) {
  return { id: user.id, name: user.name, email: user.email, avatarUrl: user.avatar_url, permissions: user.permissions }
}

/**
 * Descobre o usuário logado pelo cabeçalho Authorization.
 * @returns id do usuário, ou null se o token estiver ausente, inválido ou vencido.
 */
function getUserIdFromRequest(req) {
  const header = req.headers.authorization ?? ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : null
  const data = token ? accessTokens.get(token) : null
  if (!data || data.expiresAt < Date.now()) return null
  return data.userId
}

/** Registra as rotas de autenticação no servidor. */
function registerAuthRoutes(server, db) {
  const findUser = (predicate) => db.get('users').find(predicate).value()

  server.post('/auth/login', (req, res) => {
    const { email, password } = req.body ?? {}
    const user = findUser((candidate) => candidate.email === email && candidate.password === password)
    if (!user) return res.status(401).json({ message: 'E-mail ou senha inválidos.' })
    res.json({ ...issueTokens(user.id), user: toAuthUser(user) })
  })

  server.post('/auth/refresh', (req, res) => {
    const { refreshToken } = req.body ?? {}
    const data = refreshTokens.get(refreshToken)
    if (!data) return res.status(401).json({ message: 'Sessão inválida. Entre novamente.' })

    // Refresh token reutilizado: possível roubo → encerra todas as sessões do usuário.
    if (data.used) {
      revokeAllForUser(data.userId)
      return res.status(401).json({ message: 'Sessão encerrada por segurança. Entre novamente.' })
    }

    data.used = true
    const user = findUser((candidate) => candidate.id === data.userId)
    if (!user) return res.status(401).json({ message: 'Usuário não encontrado.' })
    res.json({ ...issueTokens(user.id), user: toAuthUser(user) })
  })

  server.post('/auth/logout', (req, res) => {
    const { refreshToken } = req.body ?? {}
    refreshTokens.delete(refreshToken)
    res.status(204).end()
  })

  // Na API real, envia um e-mail. Aqui só responde "ok" (sem revelar se o e-mail existe).
  server.post('/auth/forgot-password', (_req, res) => res.status(204).end())

  // Na API real, confere o código do e-mail. Aqui aceita qualquer código e troca a senha do admin.
  server.post('/auth/reset-password', (req, res) => {
    const { token, password } = req.body ?? {}
    if (!token) return res.status(422).json({ message: 'Link inválido.', errors: { token: 'Código ausente.' } })
    if (!password || password.length < 8) {
      return res.status(422).json({ message: 'Dados inválidos.', errors: { password: 'A senha precisa ter pelo menos 8 caracteres.' } })
    }
    db.get('users').find({ id: 1 }).assign({ password }).write()
    res.status(204).end()
  })

  server.get('/auth/me', (req, res) => {
    const userId = getUserIdFromRequest(req)
    const user = userId ? findUser((candidate) => candidate.id === userId) : null
    if (!user) return res.status(401).json({ message: 'Não autenticado.' })
    res.json(toAuthUser(user))
  })
}

module.exports = { registerAuthRoutes, getUserIdFromRequest }
