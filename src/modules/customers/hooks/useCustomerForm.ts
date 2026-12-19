/**
 * Regras do formulário de cliente (criar e editar).
 * Monta o formulário, carrega o cliente na edição, salva e trata erros.
 */
import { zodResolver } from '@hookform/resolvers/zod'
import { useCallback, useEffect, useRef, type BaseSyntheticEvent } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { useUnsavedChangesGuard } from '@/shared/hooks/useUnsavedChangesGuard'
import { applyFieldErrors, getApiFieldErrors, getErrorMessage } from '@/shared/lib/errors'
import { useCreateCustomerMutation, useGetCustomerQuery, useUpdateCustomerMutation } from '../api/customersApi'
import { toCustomerFieldErrors, toCustomerFormValues } from '../mappers/customerMapper'
import { customerSchema, type CustomerFormValues } from '../schemas/customerSchema'

const emptyValues: CustomerFormValues = { name: '', email: '', phone: '', birthDate: '', status: 'active' }

/**
 * @param customerId id do cliente para editar; sem id, o formulário cria um cliente novo.
 */
export function useCustomerForm(customerId?: string) {
  const navigate = useNavigate()
  const isEditing = Boolean(customerId)

  // Na criação não há o que buscar, então pulamos a requisição ("skip").
  const customerQuery = useGetCustomerQuery(customerId ?? '', { skip: !isEditing })
  const [createCustomer] = useCreateCustomerMutation()
  const [updateCustomer] = useUpdateCustomerMutation()

  const form = useForm<CustomerFormValues>({ resolver: zodResolver(customerSchema), defaultValues: emptyValues })

  // Marca que salvamos com sucesso, para o aviso de "alterações não salvas" não bloquear a saída.
  const savedRef = useRef(false)
  // Se a pessoa tentar sair com o formulário alterado e não salvo, perguntamos antes.
  const hasUnsavedChanges = useCallback(() => form.formState.isDirty && !savedRef.current, [form.formState.isDirty])
  const unsavedChanges = useUnsavedChangesGuard(hasUnsavedChanges)

  // Quando o cliente chega da API, preenchemos o formulário com os dados dele.
  useEffect(() => {
    if (customerQuery.data) form.reset(toCustomerFormValues(customerQuery.data))
  }, [customerQuery.data, form])

  /** Salva o cliente (cria ou atualiza) e volta para a lista. */
  async function save(values: CustomerFormValues) {
    try {
      if (customerId) {
        await updateCustomer({ id: customerId, values }).unwrap()
        toast.success('Cliente atualizado com sucesso')
      } else {
        await createCustomer(values).unwrap()
        toast.success('Cliente criado com sucesso')
      }
      savedRef.current = true
      navigate('/customers')
    } catch (error) {
      // Se a API apontar erro em algum campo (ex.: e-mail já usado), mostramos embaixo do campo.
      // O mapper traduz os nomes de campo da API para os do formulário — o hook não conhece a API.
      const apiFieldErrors = getApiFieldErrors(error)
      const showedOnFields = apiFieldErrors !== null && applyFieldErrors(form.setError, toCustomerFieldErrors(apiFieldErrors))
      // Se não deu para mostrar em nenhum campo, avisamos com uma mensagem geral.
      if (!showedOnFields) toast.error(getErrorMessage(error))
    }
  }

  // O envio só roda quando a pessoa clica em salvar (nunca durante a renderização).
  const submit = (event?: BaseSyntheticEvent) => form.handleSubmit(save)(event)
  const cancel = useCallback(() => navigate('/customers'), [navigate])

  return {
    form,
    isEditing,
    isLoading: customerQuery.isLoading,
    hasError: customerQuery.isError,
    retry: customerQuery.refetch,
    isSaving: form.formState.isSubmitting,
    unsavedChanges, // { isOpen, stay, leave } para o UnsavedChangesDialog
    submit,
    cancel,
  }
}
