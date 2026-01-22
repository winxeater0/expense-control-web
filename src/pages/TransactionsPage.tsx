import { useEffect, useState } from 'react'
import { tableStyles } from '../styles/table-styles'
import type { Person, Category, Transaction } from '../types'
import { TransactionType } from '../enums/transaction-type'
import { getPeople } from '../api/people.api'
import { getCategories } from '../api/categories.api'
import {
  getTransactions,
  createTransaction,
} from '../api/transactions.api'

export function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [people, setPeople] = useState<Person[]>([])
  const [categories, setCategories] = useState<Category[]>([])

  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState<TransactionType>(1)
  const [personId, setPersonId] = useState('')
  const [categoryId, setCategoryId] = useState('')

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const selectedPerson = people.find(p => p.id === personId)

  const isMinor = selectedPerson ? selectedPerson.age < 18 : false

  const filteredCategories = categories.filter(c => {
    if (type === 1) return c.purpose !== 2
    return c.purpose !== 1
  })

  async function loadData() {
    try {
      setLoading(true)

      const [tx, ppl, cat] = await Promise.all([
        getTransactions(),
        getPeople(),
        getCategories(),
      ])

      setTransactions(tx)
      setPeople(ppl)
      setCategories(cat)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  async function handleCreateTransaction(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    if (!description.trim()) {
      setError('Descrição é obrigatória')
      return
    }

    const parsedAmount = Number(amount.replace(',', '.'))

    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setError('Valor inválido')
      return
    }

    if (!personId || !categoryId) {
      setError('Pessoa e categoria são obrigatórias')
      return
    }

    try {
      await createTransaction({
        description,
        amount: parsedAmount,
        type,
        personId,
        categoryId,
      })

      setDescription('')
      setAmount('0')
      setCategoryId('')
      await loadData()
    } catch (err) {
      setError((err as Error).message)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  useEffect(() => {
    if (isMinor) {
      setType(1)
    }
  }, [isMinor])

  return (
    <div>
      <h2>Transações</h2>

      {/* FORM */}
      <form onSubmit={handleCreateTransaction} style={styles.form}>
        <input
          placeholder="Descrição"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />

        <input
          type="text"
          inputMode="decimal"
          placeholder="Valor"
          value={amount}
          onChange={e => setAmount(e.target.value)}
        />

        <select
          value={personId}
          onChange={e => setPersonId(e.target.value)}
        >
          <option value="">Pessoa</option>
          {people.map(p => (
            <option key={p.id} value={p.id}>
              {p.name} ({p.age})
            </option>
          ))}
        </select>

        <select
          value={type}
          disabled={isMinor}
          onChange={e => setType(Number(e.target.value) as TransactionType)}
        >
          <option value={TransactionType.Expense}>Despesa</option>
          <option value={TransactionType.Income}>Receita</option>
        </select>

        <select
          value={categoryId}
          onChange={e => setCategoryId(e.target.value)}
        >
          <option value="">Categoria</option>
          {filteredCategories.map(c => (
            <option key={c.id} value={c.id}>
              {c.description}
            </option>
          ))}
        </select>

        <button type="submit">Adicionar</button>
      </form>

      {isMinor && (
        <p style={styles.warning}>
          ⚠️ Menores de idade só podem registrar despesas
        </p>
      )}

      {loading && <p>Carregando...</p>}
      {error && <p style={styles.error}>{error}</p>}

      {/* LISTAGEM */}
      <table style={tableStyles.table}>
        <thead style={tableStyles.thead}>
          <tr>
            <th style={tableStyles.th}>Descrição</th>
            <th style={tableStyles.th}>Valor</th>
            <th style={tableStyles.th}>Tipo</th>
            <th style={tableStyles.th}>Pessoa</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map(tx => {
            return (
              <tr key={tx.id}>
                <td style={tableStyles.td}>{tx.description}</td>
                <td style={tableStyles.td}>{tx.amount.toFixed(2)}</td>
                <td style={tableStyles.td}>{tx.type === 'Income' ? 'Receita' : 'Despesa'}</td>
                <td style={tableStyles.td}>{tx.person.name}</td>
              </tr>
            )
          })}

          {transactions.length === 0 && !loading && (
            <tr>
              <td colSpan={4}>Nenhuma transação cadastrada</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

const styles = {
  form: {
    display: 'flex',
    gap: '0.5rem',
    marginBottom: '1rem',
    flexWrap: 'wrap' as const,
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse' as const,
  },
  error: {
    color: 'red',
  },
  warning: {
    color: '#b45309',
  },
}
