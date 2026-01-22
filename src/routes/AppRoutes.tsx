import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { MainLayout } from '../layout/MainLayout'

import { PeoplePage } from '../pages/PeoplePage'
import { CategoriesPage } from '../pages/CategoriesPage'
import { TransactionsPage } from '../pages/TransactionsPage'
import { ReportsPage } from '../pages/ReportsPage'

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/people" />} />
          <Route path="/people" element={<PeoplePage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/transactions" element={<TransactionsPage />} />
          <Route path="/reports" element={<ReportsPage />} />
        </Route>

        <Route path="*" element={<h1>Página não encontrada</h1>} />
      </Routes>
    </BrowserRouter>
  )
}
