import { useEffect, useState } from 'react'
import { tableStyles } from '../styles/table-styles'
import type { Person } from '../types'
import {
  getPeople,
  createPerson,
  deletePerson,
} from '../api/people.api'

export function PeoplePage() {
  const [people, setPeople] = useState<Person[]>([])
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function loadPeople() {
    try {
      setLoading(true)
      const data = await getPeople()
      setPeople(data)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  async function handleCreatePerson(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    if (!name.trim()) {
      setError('Nome é obrigatório')
      return
    }

    const parsedAge = Number(age)

    if (!Number.isInteger(parsedAge) || parsedAge <= 0) {
      setError('Idade inválida')
      return
    }

    try {
      await createPerson({ name, age: parsedAge })
      setName('')
      setAge('0')
      await loadPeople()
    } catch (err) {
      setError((err as Error).message)
    }
  }

  async function handleDeletePerson(person: Person) {
    const confirmDelete = window.confirm(
      `Deseja realmente excluir ${person.name}?`
    )

    if (!confirmDelete) return

    try {
      await deletePerson(person.id)
      await loadPeople()
    } catch (err) {
      setError((err as Error).message)
    }
  }

  useEffect(() => {
    loadPeople()
  }, [])

  return (
    <div>
      <h2>Pessoas</h2>

      {/* FORM */}
      <form onSubmit={handleCreatePerson} style={styles.form}>
        <input
          type="text"
          placeholder="Nome"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <input
          type="text"
          inputMode="numeric"
          placeholder="Idade"
          value={age}
          onChange={e => setAge(e.target.value)}
        />

        <button type="submit">Adicionar</button>
      </form>

      {/* FEEDBACK */}
      {loading && <p>Carregando...</p>}
      {error && <p style={styles.error}>{error}</p>}

      {/* LISTA */}
      <table style={tableStyles.table}>
        <thead style={tableStyles.thead}>
          <tr>
            <th style={tableStyles.th}>Nome</th>
            <th style={tableStyles.th}>Idade</th>
            <th style={tableStyles.th}>Ações</th>
          </tr>
        </thead>
        <tbody>
          {people.map(person => (
            <tr key={person.id}>
              <td style={tableStyles.td}>{person.name}</td>
              <td style={tableStyles.td}>{person.age}</td>
              <td style={tableStyles.td}>
                <button
                  onClick={() => handleDeletePerson(person)}
                  style={styles.deleteButton}
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))}

          {people.length === 0 && !loading && (
            <tr>
              <td colSpan={3}>Nenhuma pessoa cadastrada</td>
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
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse' as const,
  },
  deleteButton: {
    color: 'red',
  },
  error: {
    color: 'red',
  },
}
