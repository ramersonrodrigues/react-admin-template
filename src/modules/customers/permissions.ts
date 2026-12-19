/** Permissões do módulo de clientes. O backend precisa conhecer os mesmos nomes. */
export const customerPermissions = {
  view: 'customers.view',
  create: 'customers.create',
  update: 'customers.update',
  delete: 'customers.delete',
} as const
