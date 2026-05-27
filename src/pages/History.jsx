import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import { supabase } from '../lib/supabase.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function History() {
  const { user } = useAuth()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadHistory() {
      if (!user?.id) return

      try {
        setLoading(true)
        setError('')

        const { data, error: dbError } = await supabase
          .from('resume_analyses')
          .select('id, created_at, target_role, ats_score, file_name')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(50)

        if (dbError) {
          setItems([])
          return
        }

        setItems(data ?? [])
      } catch (err) {
        setError(err?.message || 'Failed to load history.')
      } finally {
        setLoading(false)
      }
    }

    loadHistory()
  }, [user?.id])

  return (
    <div className="min-h-svh bg-[var(--bg-base)]">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[var(--text-primary)]">Analysis history</h1>
          <p className="mt-2 text-[var(--text-dim)]">Your saved resume analyses — premium feature</p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <svg className="h-8 w-8 animate-spin text-violet-400" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
            </svg>
          </div>
        ) : error ? (
          <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4 text-sm text-rose-300">
            {error}
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--border-default)] bg-[var(--bg-card)] px-6 py-16 text-center">
            <p className="text-[var(--text-muted)]">No saved analyses yet.</p>
            <Link
              to="/"
              className="mt-4 inline-flex rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:from-violet-500 hover:to-violet-400"
            >
              Analyze a resume
            </Link>
          </div>
        ) : (
          <ul className="space-y-3">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex flex-col gap-2 rounded-xl border border-[var(--border-default)] bg-[var(--bg-card)] p-5 transition hover:border-violet-500/30 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-medium text-[var(--text-primary)]">{item.file_name || 'Resume analysis'}</p>
                  <p className="text-sm text-[var(--text-dim)]">{item.target_role || 'General'}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-bold text-violet-400">{item.ats_score ?? '—'}</span>
                  <span className="text-xs text-[var(--text-dim)]">
                    {item.created_at
                      ? new Date(item.created_at).toLocaleDateString()
                      : ''}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}
