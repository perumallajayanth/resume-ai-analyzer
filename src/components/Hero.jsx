import { scrollToSection } from '../lib/scrollToSection.js'

export default function Hero() {
  return (
    <section id="dashboard" className="relative overflow-hidden pt-12 pb-10 sm:pt-16 sm:pb-14">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[var(--glow-violet)] blur-[120px]" />
        <div className="absolute right-0 top-24 h-[280px] w-[400px] rounded-full bg-[var(--glow-cyan)] blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              `linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)`,
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-[var(--text-muted)] dark:text-violet-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-400" />
          </span>
          AI-powered resume intelligence
        </div>

        <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
          Optimize your resume for{' '}
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
            ATS & recruiters
          </span>
        </h1>

        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--text-muted)]">
          Upload your resume to get instant ATS scoring, skill gap analysis, and tailored
          interview questions — built for modern hiring pipelines.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => scrollToSection('upload')}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition hover:from-violet-500 hover:to-violet-400"
          >
            Analyze resume
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('interview')}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-default)] bg-[var(--bg-subtle)] px-6 py-3 text-sm font-semibold text-[var(--text-secondary)] transition hover:border-violet-500/30 hover:bg-violet-500/10 hover:text-[var(--text-primary)]"
          >
            Interview prep
          </button>
          <span className="text-sm text-[var(--text-dim)]">PDF · Max 5MB · No account required</span>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {[
            { label: 'Avg. ATS boost', value: '+34%' },
            { label: 'Skills tracked', value: '120+' },
            { label: 'Analysis time', value: '<30s' },
            { label: 'Users this week', value: '2.4k' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-faint)] px-4 py-4 backdrop-blur-sm"
            >
              <dt className="text-xs font-medium uppercase tracking-wider text-[var(--text-dim)]">
                {stat.label}
              </dt>
              <dd className="mt-1 text-2xl font-bold text-[var(--text-primary)]">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
