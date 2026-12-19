/**
 * Gera o "banco" da API simulada (mock-server/db.json) com dados de exemplo.
 * Rode com: npm run mock:seed  (apaga os dados atuais e cria tudo de novo)
 *
 * Os dados ficam no formato da API (DTO): nomes em snake_case, datas em texto, dinheiro em centavos.
 */
const fs = require('node:fs')
const path = require('node:path')

const DB_PATH = path.join(__dirname, 'db.json')

const firstNames = ['Ana', 'Bruno', 'Carla', 'Diego', 'Eduarda', 'Felipe', 'Gabriela', 'Henrique', 'Isabela', 'João', 'Larissa', 'Marcos', 'Natália', 'Otávio', 'Paula', 'Rafael', 'Sofia', 'Thiago', 'Vanessa', 'William']
const lastNames = ['Souza', 'Lima', 'Oliveira', 'Santos', 'Pereira', 'Costa', 'Almeida', 'Ribeiro', 'Carvalho', 'Gomes', 'Martins', 'Rocha']

/** Remove acentos para montar e-mails (ex.: "João" → "joao"). */
function slug(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

/** Formata uma data como "AAAA-MM-DD". */
function dateOnly(date) {
  return date.toISOString().slice(0, 10)
}

/** Gera os clientes de exemplo (sempre os mesmos, para facilitar os testes). */
function createCustomers(count) {
  const customers = []
  for (let index = 0; index < count; index++) {
    const firstName = firstNames[index % firstNames.length]
    const lastName = lastNames[(index * 7) % lastNames.length]
    const createdAt = new Date(Date.UTC(2026, 11, 18 - index * 3, 10 + (index % 8), (index * 13) % 60))
    customers.push({
      id: index + 1,
      full_name: `${firstName} ${lastName}`,
      email: `${slug(firstName)}.${slug(lastName)}${index + 1}@exemplo.com`,
      phone_number: index % 4 === 0 ? null : `(11) 9${String(80000000 + index * 12345).slice(0, 4)}-${String(1000 + index * 37).slice(0, 4)}`,
      birth_date: index % 5 === 0 ? null : dateOnly(new Date(Date.UTC(1970 + (index % 35), index % 12, 1 + (index % 28)))),
      is_active: index % 6 !== 0,
      created_at: createdAt.toISOString(),
    })
  }
  return customers
}

/** Totais dos últimos 6 meses para os gráficos do painel. */
function createMonthly() {
  const months = []
  for (let offset = 5; offset >= 0; offset--) {
    const month = new Date(Date.UTC(2026, 11 - offset, 1))
    months.push({
      month: dateOnly(month),
      revenue_cents: 1_800_000 + (5 - offset) * 210_000 + (offset % 2) * 95_000,
      orders: 140 + (5 - offset) * 12 + (offset % 3) * 7,
    })
  }
  return months
}

const allPermissions = ['customers.view', 'customers.create', 'customers.update', 'customers.delete']

const db = {
  // Usuários de demonstração. Senhas em texto puro SÓ porque é uma API simulada.
  users: [
    { id: 1, name: 'Admin Demo', email: 'admin@demo.com', password: 'admin123', phone_number: '(11) 99999-0000', avatar_url: null, permissions: allPermissions },
    { id: 2, name: 'Visitante Demo', email: 'viewer@demo.com', password: 'viewer123', phone_number: null, avatar_url: null, permissions: ['customers.view'] },
  ],
  customers: createCustomers(42),
  dashboard: { monthly: createMonthly() },
}

fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2))
console.log(`Banco da API simulada criado em ${DB_PATH} (${db.customers.length} clientes, ${db.users.length} usuários).`)
