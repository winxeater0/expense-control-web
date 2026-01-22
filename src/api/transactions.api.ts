import { http } from './http'

export async function getTransactions() {
  const response = await http.get('/transactions')
  return response.data
}

export async function createTransaction(data: {
  description: string
  amount: number
  type: 2 | 1
  personId: string
  categoryId: string
}) {
  await http.post('/transactions', data)
}
