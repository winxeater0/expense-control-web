export const CategoryPurpose = {
  Expense: 1,
  Income: 2,
  Both: 3,
} as const

export type CategoryPurpose =
  (typeof CategoryPurpose)[keyof typeof CategoryPurpose]