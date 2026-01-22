import { Outlet } from 'react-router-dom'
import { Navbar } from '../components/Navbar'

export function MainLayout() {
  return (
    <div style={styles.container}>
      <Navbar />
      <main style={styles.content}>
        <Outlet />
      </main>
    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
  },
  content: {
    flex: 1,
    padding: '2rem',
  },
}
