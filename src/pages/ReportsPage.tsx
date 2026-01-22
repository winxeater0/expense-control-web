import { useEffect, useState } from 'react'
import type { PeopleReportResponse } from '../types'
import { getPeopleReport } from '../api/reports.api'
import { tableStyles } from '../styles/table-styles'

export function ReportsPage() {
  const [report, setReport] = useState<PeopleReportResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function loadReport() {
    try {
      setLoading(true)
      const data = await getPeopleReport()
      setReport(data)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadReport()
  }, [])

  if (loading) return <p>Carregando relatório...</p>
  if (error) return <p style={{ color: 'red' }}>{error}</p>

  if (!report) return null

  return (
    <div>
      <h2>Relatório por Pessoa</h2>

      <table style={tableStyles.table}>
        <thead style={tableStyles.thead}>
          <tr>
            <th style={tableStyles.th}>Pessoa</th>
            <th style={tableStyles.th}>Receitas</th>
            <th style={tableStyles.th}>Despesas</th>
            <th style={tableStyles.th}>Saldo</th>
          </tr>
        </thead>
        <tbody>
          {report.people.map(p => (
            <tr key={p.personId}>
              <td style={tableStyles.td}>{p.name}</td>
              <td style={tableStyles.income}>{p.totalIncome.toFixed(2)}</td>
              <td style={tableStyles.expense}>{p.totalExpense.toFixed(2)}</td>
              <td style={p.balance >= 0 ? tableStyles.income : tableStyles.expense}>
                {p.balance.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>

        <tfoot>
          <tr>
            <td><strong>Total Geral</strong></td>
            <td style={tableStyles.income}><strong>{report.totalIncome.toFixed(2)}</strong></td>
            <td style={tableStyles.expense}><strong>{report.totalExpense.toFixed(2)}</strong></td>
            <td
              style={
                report.balance >= 0 ? tableStyles.income : tableStyles.expense
              }
            >
              <strong>{report.balance.toFixed(2)}</strong>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
}
