import type { CategoryPurpose } from '../enums/category-purpose'

export interface Person {
  id: string
  name: string
  age: number
}

export interface Category {
  id: string
  description: string
  purpose: CategoryPurpose
}

export interface Transaction {
  id: string
  description: string
  amount: number
  type: 'Income' | 'Expense'
  person: Person
  categoryId: string
}

//Reports
export interface PersonReport {
  personId: string
  name: string
  totalIncome: number
  totalExpense: number
  balance: number
}

export interface PeopleReportResponse {
  people: PersonReport[]
  totalIncome: number
  totalExpense: number
  balance: number
}
