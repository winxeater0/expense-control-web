import { useEffect, useState } from 'react'
import { tableStyles } from '../styles/table-styles'
import { CategoryPurpose } from '../enums/category-purpose'
import type { Category } from '../types'
import {
  getCategories,
  createCategory,
} from '../api/categories.api'


export function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [description, setDescription] = useState('')
  const [purpose, setPurpose] = useState<CategoryPurpose>(CategoryPurpose.Expense)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function loadCategories() {
    try {
      setLoading(true)
      const data = await getCategories()
      setCategories(data)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  async function handleCreateCategory(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    if (!description.trim()) {
      setError('Descrição é obrigatória')
      return
    }

    try {
      await createCategory({
        description,
        purpose,
      })

      setDescription('')
      setPurpose(1)
      await loadCategories()
    } catch (err) {
      setError((err as Error).message)
    }
  }

  useEffect(() => {
    loadCategories()
  }, [])

  return (
    <div>
      <h2>Categorias</h2>

      {/* FORM */}
      <form onSubmit={handleCreateCategory} style={styles.form}>
        <input
          type="text"
          placeholder="Descrição"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />

        <select
          value={purpose}
          onChange={e => setPurpose(Number(e.target.value) as CategoryPurpose)}
        >
          <option value={CategoryPurpose.Expense}>Despesa</option>
          <option value={CategoryPurpose.Income}>Receita</option>
          <option value={CategoryPurpose.Both}>Ambas</option>
        </select>

        <button type="submit">Adicionar</button>
      </form>

      {/* FEEDBACK */}
      {loading && <p>Carregando...</p>}
      {error && <p style={styles.error}>{error}</p>}

      {/* LISTA */}
      <table style={styles.table}>
        <thead style={tableStyles.thead}>
          <tr>
            <th style={tableStyles.th}>Descrição</th>
            <th style={tableStyles.th}>Finalidade</th>
          </tr>
        </thead>
        <tbody>
          {categories.map(category => (
            <tr key={category.id}>
              <td style={tableStyles.td}>{category.description}</td>
              <td style={tableStyles.td}>{translatePurpose(category.purpose)}</td>
            </tr>
          ))}

          {categories.length === 0 && !loading && (
            <tr>
              <td style={tableStyles.td} colSpan={2}>Nenhuma categoria cadastrada</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

function translatePurpose(purpose: CategoryPurpose) {
  switch (purpose) {
    case 2:
      return 'Receita'
    case 1:
      return 'Despesa'
    case 3:
      return 'Ambas'
    default:
      return purpose
  }
}

const styles = {
  form: {
    display: 'flex',
    gap: '0.5rem',
    marginBottom: '1rem',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse' as const,
  },
  error: {
    color: 'red',
  },
}
