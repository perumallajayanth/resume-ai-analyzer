import { useEffect } from 'react'

import { Link, useNavigate } from 'react-router-dom'

import { useAuth } from '../context/AuthContext.jsx'

export default function Signup() {

  const navigate = useNavigate()

  const {
    isAuthenticated,
    continueAsGuest,
  } = useAuth()

  useEffect(() => {

    if (isAuthenticated) {

      navigate('/', {
        replace: true,
      })
    }

  }, [isAuthenticated, navigate])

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
            'radial-gradient(600px circle at 80% 10%, rgba(139,92,246,0.15), transparent 50%), radial-gradient(500px circle at 20% 80%, rgba(34,211,238,0.1), transparent 50%)',
        }}
      />

      <div className="relative w-full max-w-md">

        <div className="mb-8 text-center">

          <Link
            to="/welcome"
            className="inline-flex items-center gap-2.5"
          >

            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 shadow-lg shadow-violet-500/25">

              <svg
                className="h-5 w-5 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >

                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />

              </svg>

            </span>

            <span className="text-xl font-semibold text-[var(--text-primary)]">

              Resume

              <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                AI
              </span>

            </span>

          </Link>

          <h1 className="mt-6 text-5xl font-bold tracking-tight text-[var(--text-primary)]">

            ResumeAI

          </h1>

          <p className="mt-4 text-lg text-[var(--text-muted)]">

            ATS scoring, skill gaps, and interview prep —
            powered by AI.

          </p>

        </div>

        <div className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] p-6 shadow-xl shadow-[var(--shadow-color)] sm:p-8">

          <div className="space-y-4">

            <Link
              to="/login"
              className="
                flex
                w-full
                items-center
                justify-center
                rounded-xl
                bg-gradient-to-r
                from-violet-600
                to-violet-500
                px-4
                py-4
                text-lg
                font-semibold
                text-white
                shadow-lg
                shadow-violet-600/25
                transition
                hover:scale-[1.01]
                hover:from-violet-500
                hover:to-violet-400
              "
            >
              Login →
            </Link>

            <button
              type="button"
              onClick={handleGuest}
              className="
                w-full
                rounded-xl
                border
                border-cyan-500/30
                bg-cyan-500/10
                px-4
                py-4
                text-lg
                font-medium
                text-cyan-200
                transition
                hover:scale-[1.01]
                hover:bg-cyan-500/20
              "
            >
              Continue as Guest →
            </button>

          </div>

          <p className="mt-8 text-center text-sm text-[var(--text-dim)]">

            Guests can analyze resumes.
            Sign in to save history and unlock premium features.

          </p>

        </div>

      </div>

    </div>
  )
}