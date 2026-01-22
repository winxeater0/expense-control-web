import { http } from './http'
import type { Person } from '../types'

export async function getPeople(): Promise<Person[]> {
  const response = await http.get<Person[]>('/people')
  return response.data
}

export async function createPerson(data: {
  name: string
  age: number
}): Promise<void> {
  await http.post('/people', data)
}

export async function deletePerson(id: string): Promise<void> {
  await http.delete(`/people/${id}`)
}
