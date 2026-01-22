export const tableStyles = {
  table: {
    width: '100%',
    borderCollapse: 'collapse' as const,
    backgroundColor: '#ffffff',
    boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
  },
  thead: {
    backgroundColor: '#f1f5f9',
  },
  th: {
    textAlign: 'left' as const,
    padding: '0.75rem',
    fontWeight: 600,
    borderBottom: '2px solid #e2e8f0',
    color: '#0f172a',
  },
  tr: {
    transition: 'background-color 0.15s ease',
  },
  td: {
    padding: '0.65rem',
    borderBottom: '1px solid #e5e7eb',
    color: '#334155',
  },
  zebraOdd: {
    backgroundColor: '#ffffff',
  },
  zebraEven: {
    backgroundColor: '#f8fafc',
  },
  hover: {
    backgroundColor: '#92a7e0',
  },
  income: {
    color: 'green',
    padding: '0.65rem',
    borderBottom: '1px solid #e5e7eb',
  },
  expense: {
    color: 'red',
    padding: '0.65rem',
    borderBottom: '1px solid #e5e7eb',
  },
}