import { useState } from 'react'

import Navbar from './components/Navbar.jsx'
import GuestBanner from './components/GuestBanner.jsx'
import Hero from './components/Hero.jsx'
import ResumeUpload from './components/ResumeUpload.jsx'
import ATSScore from './components/ATSScore.jsx'
import SkillAnalysis from './components/SkillAnalysis.jsx'
import InterviewQuestions from './components/InterviewQuestions.jsx'

function App() {

  // NO SAVED FAKE RESULTS

  const [analysis, setAnalysis] =
    useState(null)

  const [isAnalyzing, setIsAnalyzing] =
    useState(false)

  const [targetRole, setTargetRole] =
    useState('Software Engineer')

  return (

    <div className="min-h-svh">

      <Navbar />

      <GuestBanner />

      <main>

        <Hero />

        <div className="mx-auto max-w-7xl space-y-16 px-4 pb-20 sm:px-6 lg:px-8">

          <div className="grid gap-6 lg:grid-cols-2 lg:items-stretch">

            <ResumeUpload

              targetRole={targetRole}

              onTargetRoleChange={
                setTargetRole
              }

              onAnalysisStart={() => {

                setIsAnalyzing(true)

                setAnalysis(null)
              }}

              onAnalysisComplete={(data) => {

                setAnalysis(data)
              }}

              onAnalysisEnd={() =>
                setIsAnalyzing(false)
              }
            />

            <ATSScore
              analysis={analysis}
              isLoading={isAnalyzing}
            />

          </div>

          <SkillAnalysis

            analysis={analysis}

            isLoading={isAnalyzing}

            targetRole={targetRole}
          />

          <InterviewQuestions

            analysis={analysis}

            isLoading={isAnalyzing}
          />

        </div>

      </main>

      <footer className="border-t border-[var(--border-subtle)] py-8">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-sm text-[var(--text-dim)] sm:flex-row sm:px-6 lg:px-8">

          <p>
            © {new Date().getFullYear()} ResumeAI.
            All rights reserved.
          </p>

          <div className="flex gap-6">

            <a
              href="#"
              className="transition hover:text-[var(--text-muted)]"
            >
              Privacy
            </a>

            <a
              href="#"
              className="transition hover:text-[var(--text-muted)]"
            >
              Terms
            </a>

            <a
              href="#"
              className="transition hover:text-[var(--text-muted)]"
            >
              Support
            </a>

          </div>

        </div>

      </footer>

    </div>
  )
}

export default App