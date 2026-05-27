const cardStyles = {
  strengths: {
    title: 'Strengths',
    border: 'border-emerald-500/20',
    badge: 'bg-emerald-500/10 text-emerald-400',
    dot: 'bg-emerald-400',
  },
  weaknesses: {
    title: 'Weaknesses',
    border: 'border-amber-500/20',
    badge: 'bg-amber-500/10 text-amber-400',
    dot: 'bg-amber-400',
  },
  missing: {
    title: 'Missing skills',
    border: 'border-rose-500/20',
    badge: 'bg-rose-500/10 text-rose-400',
    dot: 'bg-rose-400',
  },
}

function InsightCard({ variant, items }) {
  const styles = cardStyles[variant]

  return (
    <article
      className={`rounded-2xl border bg-[var(--bg-card)] p-6 shadow-xl shadow-[var(--shadow-color)] ${styles.border}`}
    >
      <div className="mb-5 flex items-center justify-between">
        <h3 className="font-semibold text-[var(--text-primary)]">{styles.title}</h3>
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${styles.badge}`}>
          {items.length}
        </span>
      </div>

      {items.length > 0 ? (
        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-faint)] px-3 py-2.5 text-sm text-[var(--text-secondary)]"
            >
              <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${styles.dot}`} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-[var(--text-dim)]">Upload and analyze a resume to see results.</p>
      )}
    </article>
  )
}

export default function SkillAnalysis({ analysis, isLoading, targetRole }) {
  if (isLoading) {
    return (
      <section id="skills" className="scroll-mt-24">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white">Resume insights</h2>
          <p className="mt-1 text-zinc-500">Generating strengths, weaknesses, and skill gaps…</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-64 animate-pulse rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]"
            />
          ))}
        </div>
      </section>
    )
  }

  return (
    <section id="skills" className="scroll-mt-24">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-[var(--text-primary)]">Resume insights</h2>
        <p className="mt-1 text-[var(--text-dim)]">
          {analysis
            ? `AI analysis for ${targetRole}`
            : 'Upload a resume to see personalized insights'}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <InsightCard variant="strengths" items={analysis?.strengths ?? []} />
        <InsightCard variant="weaknesses" items={analysis?.weaknesses ?? []} />
        <InsightCard variant="missing" items={analysis?.missingSkills ?? []} />
      </div>

      {analysis?.suggestions?.length > 0 ? (
        <div className="mt-6 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-6">
          <h3 className="font-semibold text-cyan-300">Improvement suggestions</h3>
          <ul className="mt-4 space-y-2">
            {analysis.suggestions.map((item, i) => (
              <li key={i} className="text-sm text-[var(--text-secondary)]">
                → {item}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  )
}
