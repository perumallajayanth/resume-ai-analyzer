import { useCallback, useMemo, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { supabase } from '../lib/supabase.js'
import { extractPdfText } from '../lib/extractPdfText.js'
import { analyzeResume } from '../services/gemini.js'

const ROLES = ['Software Engineer', 'Product Manager', 'Data Analyst']

export default function ResumeUpload({
  targetRole,
  onTargetRoleChange,
  onAnalysisStart,
  onAnalysisComplete,
  onAnalysisEnd,
}) {
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')
  const [status, setStatus] = useState('idle')
  const [uploadedUrl, setUploadedUrl] = useState('')

  const isProcessing = status !== 'idle'

  const handleAccepted = useCallback((acceptedFiles) => {
    const picked = acceptedFiles?.[0] ?? null
    if (!picked) return
    setError('')
    setUploadedUrl('')
    setFile(picked)
  }, [])

  const handleRejected = useCallback((fileRejections) => {
    const first = fileRejections?.[0]
    const message =
      first?.errors?.[0]?.message ?? 'Please upload a PDF file (max 5MB).'
    setFile(null)
    setError(message)
  }, [])

  const accept = useMemo(() => ({ 'application/pdf': ['.pdf'] }), [])

  const runUploadAndAnalysis = useCallback(async () => {
    if (!file) return

    try {
      setError('')
      setUploadedUrl('')
      onAnalysisStart?.()

      setStatus('extracting')
      const plainText = await extractPdfText(file)

      setStatus('uploading')
      try {
        const uniqueName =
          typeof crypto !== 'undefined' && crypto.randomUUID
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(16).slice(2)}`
        const path = `uploads/${uniqueName}.pdf`

        const { error: uploadError } = await supabase.storage
          .from('resumes')
          .upload(path, file, {
            contentType: 'application/pdf',
            upsert: false,
            cacheControl: '3600',
          })

        if (uploadError) throw uploadError

        const { data } = supabase.storage.from('resumes').getPublicUrl(path)
        if (data?.publicUrl) setUploadedUrl(data.publicUrl)
      } catch (uploadErr) {
        console.warn('Storage upload skipped:', uploadErr?.message)
      }

      setStatus('analyzing')
      const analysis = await analyzeResume(plainText, targetRole)
      onAnalysisComplete?.(analysis)
    } catch (e) {
      setError(e?.message || 'Something went wrong. Please try again.')
    } finally {
      setStatus('idle')
      onAnalysisEnd?.()
    }
  }, [file, targetRole, onAnalysisStart, onAnalysisComplete, onAnalysisEnd])

  const { getRootProps, getInputProps, isDragActive, isDragReject, open } =
    useDropzone({
      accept,
      maxFiles: 1,
      multiple: false,
      maxSize: 5 * 1024 * 1024,
      onDropAccepted: handleAccepted,
      onDropRejected: handleRejected,
      noClick: true,
      noKeyboard: true,
      disabled: isProcessing,
    })

  const statusLabel = {
    extracting: 'Extracting text…',
    uploading: 'Uploading to cloud…',
    analyzing: 'Analyzing with AI…',
  }[status]

  return (
    <section id="upload" className="scroll-mt-24">
      <div className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] p-6 shadow-xl shadow-[var(--shadow-color)] sm:p-8">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">Upload resume</h2>
            <p className="mt-1 text-sm text-[var(--text-dim)]">
              Drag and drop or browse to start your analysis
            </p>
          </div>
          <span className="shrink-0 rounded-lg bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400">
            Secure & private
          </span>
        </div>

        <div
          {...getRootProps()}
          className={`group relative overflow-hidden rounded-xl border-2 border-dashed transition-all ${
            isDragReject || error
              ? 'border-rose-500/50 bg-rose-500/5'
              : isDragActive
                ? 'border-violet-400 bg-violet-500/10'
                : 'border-[var(--border-default)] bg-[var(--bg-faint)] hover:border-violet-500/40 hover:bg-violet-500/5'
          } ${isProcessing ? 'pointer-events-none opacity-70' : ''}`}
        >
          <input {...getInputProps()} />

          <button
            type="button"
            onClick={open}
            disabled={isProcessing}
            className="relative flex min-h-[220px] w-full cursor-pointer flex-col items-center justify-center px-4 py-10 text-center focus:outline-none disabled:cursor-not-allowed"
          >
            {file ? (
              <div className="flex flex-col items-center gap-3">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/20 text-violet-300">
                  <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </span>
                <p className="max-w-[42ch] truncate font-medium text-[var(--text-primary)]">{file.name}</p>
                <p className="text-sm text-[var(--text-dim)]">
                  {(file.size / 1024).toFixed(1)} KB · PDF ready
                </p>
                <span className="text-sm font-medium text-violet-400">Choose a different PDF</span>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-zinc-400">
                  <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l-3 3m3-3l3 3M6.75 19.5a4.5 4.5 0 01-.88-8.91 5.25 5.25 0 0110.35-1.52 4.5 4.5 0 012.03 8.43" />
                  </svg>
                </span>
                <p className="font-medium text-[var(--text-primary)]">
                  Drag & drop your <span className="text-violet-300">PDF</span> here
                </p>
                <p className="text-sm text-[var(--text-dim)]">or click to browse · Max 5MB</p>
              </div>
            )}
          </button>
        </div>

        {error ? (
          <div className="mt-3 rounded-xl border border-rose-500/20 bg-rose-500/5 px-4 py-3">
            <p className="text-sm font-medium text-rose-300">{error}</p>
          </div>
        ) : null}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {ROLES.map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => onTargetRoleChange?.(role)}
                disabled={isProcessing}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition disabled:opacity-50 ${
                  targetRole === role
                    ? 'border-violet-500/50 bg-violet-500/20 text-violet-200'
                    : 'border-[var(--border-default)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={runUploadAndAnalysis}
            disabled={!file || isProcessing}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition enabled:hover:from-violet-500 enabled:hover:to-violet-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isProcessing ? (
              <>
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                </svg>
                {statusLabel}
              </>
            ) : (
              'Upload & analyze'
            )}
          </button>
        </div>

        {uploadedUrl ? (
          <div className="mt-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3">
            <p className="text-sm font-medium text-emerald-300">Uploaded successfully</p>
            <a
              href={uploadedUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-1 block truncate text-xs text-zinc-400 underline hover:text-zinc-200"
            >
              {uploadedUrl}
            </a>
          </div>
        ) : null}
      </div>
    </section>
  )
}
