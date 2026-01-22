export const TransactionType = {
  Expense: 1,
  Income: 2
} as const

export type TransactionType =
  (typeof TransactionType)[keyof typeof TransactionType]