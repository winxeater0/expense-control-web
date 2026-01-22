import { http } from './http'
import type { Category } from '../types'

export async function getCategories(): Promise<Category[]> {
  const response = await http.get<Category[]>('/categories')
  return response.data
}

export async function createCategory(data: {
  description: string
  purpose: 2 | 1 | 3
}): Promise<void> {
  await http.post('/categories', data)
}
