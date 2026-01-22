import type { CSSProperties } from 'react'
import { NavLink } from 'react-router-dom'

export function Navbar() {
  return (
    <nav style={styles.nav}>
      <h3 style={styles.title}>💰 Controle de Gastos</h3>

      <NavLink to="/people" style={styles.link}>Pessoas</NavLink>
      <NavLink to="/categories" style={styles.link}>Categorias</NavLink>
      <NavLink to="/transactions" style={styles.link}>Transações</NavLink>
      <NavLink to="/reports" style={styles.link}>Relatórios</NavLink>
    </nav>
  )
}

const styles: Record<string, CSSProperties> = {
  nav: {
    width: '220px',
    minHeight: '100vh',
    padding: '1rem',
    backgroundColor: '#1f2937',
    color: '#fff',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  title: {
    marginBottom: '1rem',
  },
  link: {
    color: '#e5e7eb',
    textDecoration: 'none',
  },
}
