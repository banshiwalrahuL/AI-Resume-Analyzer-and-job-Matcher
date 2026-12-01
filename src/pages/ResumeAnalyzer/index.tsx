import { ArrowRight, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { AnalysisProgress } from '@/components/resume/AnalysisProgress'
import { ResumeDropzone } from '@/components/resume/ResumeDropzone'
import { ResumePreview } from '@/components/resume/ResumePreview'
import { ResumeVersionList } from '@/components/resume/ResumeVersionList'
import { GlassButton, GlassPanel, glassButtonClass } from '@/components/glass'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useResumeQuery, useResumesQuery, useUploadResumeMutation } from '@/queries/resumes'
import { paths } from '@/routes/paths'
import { validateResumeFile } from '@/schemas/resume'
import { SCORE_DISCLAIMER } from '@/constants/brand'
import { describeApiError } from '@/utils/errorMessage'

export default function ResumeAnalyzerPage() {
  usePageTitle('Resume Analyzer')
  const [file, setFile] = useState<File | null>(null)
  const [fileError, setFileError] = useState<string | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)
  const [uploadedId, setUploadedId] = useState<string | undefined>()

  const resumes = useResumesQuery()
  const upload = useUploadResumeMutation()
  const uploaded = useResumeQuery(uploadedId)

  // Revoke the preview URL when it is replaced or the page unmounts.
  useEffect(() => () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
  }, [previewUrl])

  const select = (selected: File) => {
    const message = validateResumeFile(selected)
    setFileError(message)
    setFile(message ? null : selected)
    const isPdf = selected.name.toLowerCase().endsWith('.pdf')
    setPreviewUrl(!message && isPdf && typeof URL.createObjectURL === 'function' ? URL.createObjectURL(selected) : null)
    setUploadedId(undefined)
    upload.reset()
  }

  const clear = () => {
    setFile(null)
    setPreviewUrl(null)
    setFileError(null)
    setUploadedId(undefined)
    setProgress(0)
    upload.reset()
  }

  const analyze = () => {
    if (!file) return
    setProgress(0)
    upload.mutate({ file, onProgress: setProgress }, { onSuccess: (resume) => setUploadedId(resume.id) })
  }

  const uploading = upload.isPending
  const status = uploading ? 'uploading' : upload.isError ? 'failed' : (uploaded.data?.status ?? 'parsing')
  const pipelineVisible = uploading || upload.isError || Boolean(uploadedId)
  const completed = status === 'completed' && uploaded.data

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header className="text-on-wallpaper">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Resume Analyzer</h1>
        <p className="text-secondary mt-2 max-w-2xl text-base sm:text-lg">
          Upload a resume to see how it scores, which skills it shows and what to improve.
        </p>
      </header>

      <GlassPanel as="section" aria-labelledby="upload-title" variant="primary" padding="lg" className="space-y-6">
        <h2 id="upload-title" className="text-lg font-semibold tracking-tight">
          Upload a resume
        </h2>

        {!file && !pipelineVisible && <ResumeDropzone onFileSelected={select} error={fileError} />}

        {file && !pipelineVisible && (
          <div className="space-y-5">
            <ResumePreview file={file} previewUrl={previewUrl} />
            <div className="flex flex-wrap gap-3">
              <GlassButton variant="primary" onClick={analyze}>
                Analyze resume
              </GlassButton>
              <GlassButton variant="ghost" onClick={clear} leadingIcon={<X className="size-4" aria-hidden="true" />}>
                Choose a different file
              </GlassButton>
            </div>
          </div>
        )}

        {pipelineVisible && (
          <div className="space-y-5">
            {file && <p className="text-secondary text-sm">Analyzing <span className="font-medium text-(--text-primary)">{file.name}</span></p>}
            <AnalysisProgress
              status={status}
              uploadProgress={progress}
              errorMessage={
                upload.isError ? describeApiError(upload.error) : (uploaded.data?.failureReason ?? (uploaded.isError ? describeApiError(uploaded.error) : undefined))
              }
              onRetry={upload.isError ? analyze : clear}
            />
            {completed && (
              <div className="flex flex-wrap gap-3">
                <Link to={paths.resumeResults(uploaded.data.id)} className={glassButtonClass({ variant: 'primary' })}>
                  View results
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <GlassButton variant="ghost" onClick={clear}>
                  Upload another version
                </GlassButton>
              </div>
            )}
            {!completed && status !== 'failed' && !uploading && (
              <p className="text-muted text-xs">This usually takes a few seconds. You can leave this page; the result will be saved with your resumes.</p>
            )}
          </div>
        )}
        <p className="text-muted text-xs">{SCORE_DISCLAIMER}</p>
      </GlassPanel>

      <GlassPanel as="section" aria-labelledby="versions-title" variant="secondary" padding="lg" className="space-y-5">
        <h2 id="versions-title" className="text-lg font-semibold tracking-tight">
          Your resumes
        </h2>
        {resumes.isPending && (
          <div role="status" aria-label="Loading resumes" className="space-y-4">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        )}
        {resumes.isError && <ErrorState title="Could not load your resumes" message={describeApiError(resumes.error)} onRetry={() => void resumes.refetch()} />}
        {resumes.data && <ResumeVersionList resumes={resumes.data} />}
      </GlassPanel>
    </div>
  )
}
