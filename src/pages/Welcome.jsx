import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Welcome() {
  const navigate = useNavigate()
  const { continueAsGuest } = useAuth()

  const handleGuest = () => {
    continueAsGuest()
    navigate('/')
  }

  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-[var(--bg-base)] px-4 py-12">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(700px circle at 30% 20%, rgba(139,92,246,0.2), transparent 55%), radial-gradient(600px circle at 70% 80%, rgba(34,211,238,0.12), transparent 55%)',
        }}
      />

      <div className="relative w-full max-w-lg">
        <div className="text-center">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 shadow-xl shadow-violet-500/30">
            <svg className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Resume<span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">AI</span>
          </h1>
          <p className="mt-4 text-[var(--text-muted)]">
            ATS scoring, skill gaps, and interview prep — powered by AI.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          <Link
            to="/login"
            className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition hover:scale-[1.02] hover:from-violet-500 hover:to-violet-400 hover:shadow-violet-500/40"
          >
            Login
            <svg className="h-4 w-4 transition group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>

          

          <button
            type="button"
            onClick={handleGuest}
            className="group flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-6 py-4 text-sm font-semibold text-cyan-200 transition hover:scale-[1.02] hover:border-cyan-400/50 hover:bg-cyan-500/20"
          >
            Continue as Guest
            <svg className="h-4 w-4 transition group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>

        <p className="mt-8 text-center text-xs text-[var(--text-dim)]">
          Guests can analyze resumes. Sign in to save history and unlock premium features.
        </p>
      </div>
    </div>
  )
}
