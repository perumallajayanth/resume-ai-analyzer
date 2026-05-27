import { scrollToSection } from '../lib/scrollToSection.js'

export default function InterviewQuestions({ analysis, isLoading }) {
  if (isLoading) {
    return (
      <section id="interview" className="scroll-mt-24">
        <div className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] p-8 shadow-xl shadow-[var(--shadow-color)]">
          <p className="text-[var(--text-muted)]">Generating interview questions…</p>
          <div className="mt-6 space-y-3">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-16 animate-pulse rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-faint)]"
              />
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (!analysis) {
    return (
      <section id="interview" className="scroll-mt-24">
        <div className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] p-8 shadow-xl shadow-[var(--shadow-color)]">
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">Interview prep</h2>
          <p className="mt-3 text-[var(--text-muted)]">
            Upload a resume to generate tailored interview questions.
          </p>
          <button
            type="button"
            onClick={() => scrollToSection('upload')}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:from-violet-500 hover:to-violet-400"
          >
            Go to upload
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>
        </div>
      </section>
    )
  }

  return (
    <section id="interview" className="scroll-mt-24">
      <div className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] p-6 shadow-xl shadow-[var(--shadow-color)] sm:p-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">Interview prep</h2>
            <p className="mt-1 text-[var(--text-dim)]">
              AI-generated questions based on your resume
            </p>
          </div>
          <button
            type="button"
            onClick={() => scrollToSection('upload')}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] px-4 py-2 text-sm font-medium text-[var(--text-muted)] transition hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            Upload another resume
          </button>
        </div>

        <div className="space-y-4">
          {analysis.interviewQuestions?.map((question, index) => (
            <div
              key={question}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-faint)] p-5 transition hover:border-violet-500/20 hover:bg-violet-500/5"
            >
              <p className="font-medium text-[var(--text-primary)]">
                <span className="mr-2 text-violet-400">Q{index + 1}.</span>
                {question}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
