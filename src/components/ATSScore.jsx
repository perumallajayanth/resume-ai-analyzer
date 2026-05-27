const defaultBreakdown = [
  { label: 'Keywords match', score: 0, color: 'bg-violet-500' },
  { label: 'Formatting', score: 0, color: 'bg-cyan-500' },
  { label: 'Section structure', score: 0, color: 'bg-fuchsia-500' },
  { label: 'Readability', score: 0, color: 'bg-emerald-500' },
]

function ScoreRing({ score }) {
  const radius = 54
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference

  return (
    <div className="relative mx-auto flex h-40 w-40 items-center justify-center">
      <svg
        className="-rotate-90"
        width="160"
        height="160"
        viewBox="0 0 160 160"
      >
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="rgb(255 255 255 / 0.06)"
          strokeWidth="10"
        />

        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="url(#scoreGradient)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700"
        />

        <defs>
          <linearGradient
            id="scoreGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold text-[var(--text-primary)]">
          {score}
        </span>

        <span className="text-xs font-medium uppercase tracking-wider text-[var(--text-dim)]">
          ATS Score
        </span>
      </div>
    </div>
  )
}

export default function ATSScore({
  analysis,
  isLoading,
}) {
  if (isLoading) {
    return (
      <section className="h-full">
        <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] p-6 shadow-xl shadow-[var(--shadow-color)] sm:p-8">
          <svg
            className="h-8 w-8 animate-spin text-violet-400"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />

            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            />
          </svg>

          <p className="mt-3 text-sm text-[var(--text-muted)]">
            Calculating ATS score…
          </p>
        </div>
      </section>
    )
  }

  const score = Number(analysis?.atsScore || 0)

  const breakdown = analysis
    ? [
        {
          label: 'Keywords match',
          score: analysis.keywords || 0,
          color: 'bg-violet-500',
        },
        {
          label: 'Formatting',
          score: analysis.formatting || 0,
          color: 'bg-cyan-500',
        },
        {
          label: 'Section structure',
          score: analysis.structure || 0,
          color: 'bg-fuchsia-500',
        },
        {
          label: 'Readability',
          score: analysis.readability || 0,
          color: 'bg-emerald-500',
        },
      ]
    : defaultBreakdown

  return (
    <section className="h-full">
      <div className="flex h-full flex-col rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] p-6 shadow-xl shadow-[var(--shadow-color)] sm:p-8">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">
            ATS compatibility
          </h2>

          <p className="mt-1 text-sm text-[var(--text-dim)]">
            {analysis
              ? 'AI evaluation completed successfully'
              : 'Upload a resume to generate your ATS score'}
          </p>
        </div>

        <ScoreRing score={score} />

        <ul className="mt-8 space-y-4">
          {breakdown.map((item) => (
            <li key={item.label}>
              <div className="mb-1.5 flex justify-between text-sm">
                <span className="text-[var(--text-muted)]">
                  {item.label}
                </span>

                <span className="font-medium text-[var(--text-primary)]">
                  {item.score}%
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                <div
                  className={`h-full rounded-full ${item.color} transition-all duration-500`}
                  style={{
                    width: `${item.score}%`,
                  }}
                />
              </div>
            </li>
          ))}
        </ul>

        {analysis?.suggestions?.length > 0 ? (
          <div className="mt-8 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              Top recommendation
            </p>

            <p className="mt-2 text-sm text-zinc-300">
              {analysis.suggestions[0]}
            </p>
          </div>
        ) : null}
      </div>
    </section>
  )
}