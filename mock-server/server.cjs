/**
 * API SIMULADA (json-server) — só para desenvolvimento, enquanto o backend real não existe.
 *
 * Ela responde exatamente o contrato da API real (ver a skill frontend-architect):
 * - autenticação com token de acesso + refresh token (auth.cjs);
 * - listas paginadas no formato { data, meta } com page/perPage/search/sort/order;
 * - erros de validação 422 no formato { message, errors: { campo: 'mensagem' } };
 * - rotas protegidas exigem "Authorization: Bearer <token>".
 *
 * Para trocar pela API real: aponte VITE_API_URL para ela e use "npm run dev:web".
 * O front não importa nada daqui.
 */
const fs = require('node:fs')
const path = require('node:path')
const jsonServer = require('json-server')
const { registerAuthRoutes, getUserIdFromRequest } = require('./auth.cjs')

const PORT = Number(process.env.MOCK_PORT) || 3333
/** Atraso artificial de cada resposta, para ver os skeletons funcionando. */
const DELAY_MS = Number(process.env.MOCK_DELAY) || 300
const DB_PATH = path.join(__dirname, 'db.json')

// Primeira execução: cria o banco com dados de exemplo.
if (!fs.existsSync(DB_PATH)) require('./seed.cjs')

const server = jsonServer.create()
const router = jsonServer.router(DB_PATH)
const db = router.db

// CORS ligado, sem log e sem servir arquivos estáticos.
server.use(jsonServer.defaults({ logger: false, static: path.join(__dirname, 'no-static') }))
server.use(jsonServer.bodyParser)

// Atraso artificial (simula a internet).
server.use((_req, _res, next) => setTimeout(next, DELAY_MS))

// ---------- Autenticação (rotas públicas) ----------
registerAuthRoutes(server, db)

// ---------- Daqui para baixo, só com login ----------
server.use((req, res, next) => {
  const userId = getUserIdFromRequest(req)
  if (!userId) return res.status(401).json({ message: 'Não autenticado.' })
  req.userId = userId
  next()
})

/** Usuário (sem senha) no formato DTO de perfil. */
function toProfileDto(user) {
  return { id: user.id, name: user.name, email: user.email, phone_number: user.phone_number, avatar_url: user.avatar_url }
}

/** Confere se o texto parece um e-mail. */
const isEmail = (value) => typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

/** Responde 422 se houver erros de validação. @returns true se respondeu. */
function rejectIfInvalid(res, errors) {
  if (Object.keys(errors).length === 0) return false
  res.status(422).json({ message: 'Confira os campos destacados.', errors })
  return true
}

// ---------- Minha conta ----------
server.get('/account/profile', (req, res) => {
  const user = db.get('users').find({ id: req.userId }).value()
  res.json(toProfileDto(user))
})

server.put('/account/profile', (req, res) => {
  const { name, email, phone_number } = req.body ?? {}
  const errors = {}
  if (!name || !String(name).trim()) errors.name = 'Informe o nome.'
  if (!isEmail(email)) errors.email = 'Informe um e-mail válido.'
  else if (db.get('users').find((user) => user.email === email && user.id !== req.userId).value()) {
    errors.email = 'Este e-mail já está em uso.'
  }
  if (rejectIfInvalid(res, errors)) return

  const user = db.get('users').find({ id: req.userId }).assign({ name, email, phone_number: phone_number ?? null }).write()
  res.json(toProfileDto(user))
})

server.post('/account/password', (req, res) => {
  const { current_password, new_password } = req.body ?? {}
  const user = db.get('users').find({ id: req.userId }).value()
  const errors = {}
  if (user.password !== current_password) errors.current_password = 'Senha atual incorreta.'
  if (!new_password || new_password.length < 8) errors.new_password = 'A nova senha precisa ter pelo menos 8 caracteres.'
  if (rejectIfInvalid(res, errors)) return

  db.get('users').find({ id: req.userId }).assign({ password: new_password }).write()
  res.status(204).end()
})

// ---------- Painel ----------
server.get('/dashboard/summary', (_req, res) => {
  const customers = db.get('customers').value()
  const monthly = db.get('dashboard.monthly').value()
  const current = monthly[monthly.length - 1]
  const previous = monthly[monthly.length - 2]
  const change = (now, before) => (before ? (now - before) / before : 0)

  res.json({
    revenue_cents: { value: current.revenue_cents, change: change(current.revenue_cents, previous.revenue_cents) },
    orders: { value: current.orders, change: change(current.orders, previous.orders) },
    new_customers: { value: customers.filter((customer) => customer.created_at >= current.month).length, change: 0.12 },
    active_customers: { value: customers.filter((customer) => customer.is_active).length, change: -0.02 },
    monthly,
  })
})

// ---------- Clientes: validação antes do json-server salvar ----------
server.use('/customers', (req, res, next) => {
  if (req.method !== 'POST' && req.method !== 'PUT') return next()

  const { full_name, email } = req.body ?? {}
  const currentId = Number(req.path.split('/')[1]) || null
  const errors = {}
  if (!full_name || !String(full_name).trim()) errors.full_name = 'Informe o nome.'
  if (!isEmail(email)) errors.email = 'Informe um e-mail válido.'
  else if (db.get('customers').find((customer) => customer.email === email && customer.id !== currentId).value()) {
    errors.email = 'Já existe um cliente com este e-mail.'
  }
  if (rejectIfInvalid(res, errors)) return

  // Campos que a API controla (o front não envia).
  if (req.method === 'POST') req.body.created_at = new Date().toISOString()
  if (req.method === 'PUT') {
    const existing = db.get('customers').find({ id: currentId }).value()
    if (existing) req.body.created_at = existing.created_at
  }
  next()
})

// Coleções internas não são expostas diretamente (ex.: /users tem as senhas de demonstração).
server.use(['/users', '/dashboard', '/db'], (_req, res) => res.status(404).json({ message: 'Não encontrado.' }))

// ---------- Tradução da paginação: nosso contrato → json-server ----------
server.use((req, res, next) => {
  if (req.method === 'GET' && req.query.page) {
    const page = Number(req.query.page) || 1
    const perPage = Number(req.query.perPage) || 10
    req.query._page = String(page)
    req.query._limit = String(perPage)
    if (req.query.search) req.query.q = req.query.search
    if (req.query.sort) {
      req.query._sort = req.query.sort
      req.query._order = req.query.order === 'desc' ? 'desc' : 'asc'
    }
    for (const key of ['page', 'perPage', 'search', 'sort', 'order']) delete req.query[key]
    // O json-server apaga _page/_limit do req.query; guardamos aqui para montar a resposta.
    res.locals.pagination = { page, perPage }
  }
  next()
})

// Monta a resposta no formato { data, meta } para listas paginadas.
router.render = (req, res) => {
  const pagination = res.locals.pagination
  if (pagination) {
    const total = Number(res.get('X-Total-Count')) || 0
    return res.json({
      data: res.locals.data,
      meta: { ...pagination, total, totalPages: Math.max(1, Math.ceil(total / pagination.perPage)) },
    })
  }
  res.json(res.locals.data)
}

server.use(router)

server.listen(PORT, () => {
  console.log(`API simulada rodando em http://localhost:${PORT}`)
  console.log('Usuários demo: admin@demo.com / admin123 (tudo)  ·  viewer@demo.com / viewer123 (só ver clientes)')
})
