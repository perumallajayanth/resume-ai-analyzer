import { Link, useNavigate } from 'react-router-dom'
import { scrollToSection } from '../lib/scrollToSection.js'
import { useAuth } from '../context/AuthContext.jsx'
import { useTheme } from '../context/ThemeContext.jsx'

const navLinks = [
  { label: 'Dashboard', id: 'dashboard' },
  { label: 'Upload', id: 'upload' },
  { label: 'Skills', id: 'skills' },
  { label: 'Interview', id: 'interview' },
]

function NavButton({ id, children, className }) {
  return (
    <button type="button" onClick={() => scrollToSection(id)} className={className}>
      {children}
    </button>
  )
}

export default function Navbar() {
  const navigate = useNavigate()
  const { isAuthenticated, isGuest, signOut } = useAuth()
  const { isDark, toggleTheme } = useTheme()

  const handleSignOut = async () => {
    await signOut()
    navigate('/welcome', { replace: true })
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-base)]/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => scrollToSection('dashboard')}
          className="flex items-center gap-2.5"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 shadow-lg shadow-violet-500/25">
            <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </span>
          <span className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
            Resume<span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">AI</span>
          </span>
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <NavButton
                id={link.id}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
              >
                {link.label}
              </NavButton>
            </li>
          ))}
         
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? (
              /* Sun icon */
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              /* Moon icon */
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          {isGuest ? (
            <span className="hidden rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-xs font-semibold text-cyan-300 sm:inline">
              Guest Mode
            </span>
          ) : null}

          {isAuthenticated ? (
            <button
              type="button"
              onClick={handleSignOut}
              className="rounded-lg border border-[var(--border-default)] px-3.5 py-2 text-sm font-medium text-[var(--text-muted)] transition hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-[var(--text-muted)] transition hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
            >
              Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  )
}
