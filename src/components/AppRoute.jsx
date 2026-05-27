import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function AppRoute({ children }) {
  const { loading, canUseAnalyzer } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-[var(--bg-base)]">
        <svg className="h-8 w-8 animate-spin text-violet-400" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
        </svg>
      </div>
    )
  }

  if (!canUseAnalyzer) {
    return <Navigate to="/welcome" replace />
  }

  return children
}
