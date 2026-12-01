import { FileText, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { SnippetPicker } from '@/components/improvement/SnippetPicker'
import { SuggestionCard } from '@/components/improvement/SuggestionCard'
import { GlassButton, GlassDropdown, GlassInput, GlassPanel, GlassTabs, glassButtonClass } from '@/components/glass'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { FormStatus } from '@/components/ui/FormStatus'
import { Skeleton } from '@/components/ui/Skeleton'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useSuggestionWorkspace } from '@/hooks/useSuggestionWorkspace'
import { useResumeContentQuery, useSuggestMutation } from '@/queries/improvement'
import { useResumesQuery } from '@/queries/resumes'
import { paths } from '@/routes/paths'
import type { ImprovementKind } from '@/types'
import { describeApiError } from '@/utils/errorMessage'
import { getSnippets, improvementTabs } from '@/utils/improvement'

export default function ResumeImprovementPage() {
  usePageTitle('Resume Improvement')
  const [kind, setKind] = useState<ImprovementKind>('summary')
  const [pickedResumeId, setPickedResumeId] = useState<string | undefined>()
  const [pickedSnippetId, setPickedSnippetId] = useState<string | undefined>()
  const [targetRole, setTargetRole] = useState('')
  const [activeKey, setActiveKey] = useState<string | undefined>()
  const [state, dispatch] = useSuggestionWorkspace()

  const resumes = useResumesQuery()
  const completed = (resumes.data ?? []).filter((r) => r.status === 'completed')
  const resumeId = pickedResumeId ?? completed[0]?.id
  const content = useResumeContentQuery(resumeId)
  const suggest = useSuggestMutation()

  const tab = improvementTabs.find((t) => t.id === kind)!
  const snippets = content.data ? getSnippets(content.data, kind) : []
  const snippet = snippets.find((s) => s.id === pickedSnippetId) ?? snippets[0]
  const snippetKey = snippet ? `${kind}:${snippet.id}` : undefined
  const results = snippetKey ? (state.suggestions[snippetKey] ?? []) : []
  const needsRole = kind === 'role-specific' && !targetRole.trim()
  const busy = suggest.isPending && activeKey === snippetKey

  // Applied text per snippet id, for the current tab only.
  const applied = Object.fromEntries(snippets.flatMap((s) => (state.applied[`${kind}:${s.id}`] !== undefined ? [[s.id, state.applied[`${kind}:${s.id}`]!]] : [])))

  const generate = () => {
    if (!resumeId || !snippet || !snippetKey || needsRole) return
    setActiveKey(snippetKey)
    suggest.mutate(
      { resumeId, kind, originalText: snippet.text, targetRole: targetRole.trim() || undefined },
      { onSuccess: (suggestions) => dispatch({ type: 'loaded', snippetKey, suggestions }) },
    )
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <header className="text-on-wallpaper">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Resume Improvement</h1>
        <p className="text-secondary mt-2 max-w-2xl text-base sm:text-lg">Review suggestions for your own resume text. You decide what to keep.</p>
      </header>

      <FormStatus tone="info">
        Suggestions only reword what is already in your resume. They never add experience, achievements or qualifications you have not told us about. Review every suggestion before using it.
      </FormStatus>

      {resumes.isPending && (
        <div role="status" aria-label="Loading resumes">
          <Skeleton className="h-24 w-full rounded-3xl" />
        </div>
      )}
      {resumes.isError && (
        <GlassPanel variant="primary">
          <ErrorState title="Could not load your resumes" message={describeApiError(resumes.error)} onRetry={() => void resumes.refetch()} />
        </GlassPanel>
      )}
      {resumes.data && completed.length === 0 && (
        <GlassPanel variant="primary">
          <EmptyState
            icon={FileText}
            title="No analyzed resume yet"
            description="Analyze a resume first so there is text to improve."
            action={<Link to={paths.resumeAnalyzer} className={glassButtonClass({ variant: 'primary', size: 'sm' })}>Go to Resume Analyzer</Link>}
          />
        </GlassPanel>
      )}

      {completed.length > 0 && resumeId && (
        <>
          <GlassPanel variant="primary" padding="md" className="grid gap-4 md:grid-cols-2">
            <GlassDropdown
              label="Resume"
              options={completed.map((r) => ({ value: r.id, label: `${r.name} (v${r.version})` }))}
              value={resumeId}
              onChange={(id) => {
                setPickedResumeId(id)
                setPickedSnippetId(undefined)
                dispatch({ type: 'reset' })
              }}
            />
            <GlassInput label="Target role (optional)" placeholder="e.g. Frontend Developer" value={targetRole} onChange={(e) => setTargetRole(e.target.value)} hint="Used to tailor wording. Required for the Role fit tab." />
          </GlassPanel>

          <GlassTabs aria-label="What to improve" tabs={improvementTabs.map((t) => ({ id: t.id, label: t.label }))} value={kind} onChange={(id) => { setKind(id as ImprovementKind); setPickedSnippetId(undefined) }}>
            <p className="text-secondary mb-4 text-sm">{tab.description}</p>

            {content.isPending && (
              <div role="status" aria-label="Loading resume content" className="grid gap-5 lg:grid-cols-2">
                <Skeleton className="h-64 w-full rounded-3xl" />
                <Skeleton className="h-64 w-full rounded-3xl" />
              </div>
            )}
            {content.isError && (
              <GlassPanel variant="primary">
                <ErrorState title="Could not load the resume text" message={describeApiError(content.error)} onRetry={() => void content.refetch()} />
              </GlassPanel>
            )}

            {content.data && (
              <div className="grid items-start gap-5 lg:grid-cols-2">
                <GlassPanel as="section" aria-labelledby="original-title" variant="secondary" padding="md" className="space-y-4">
                  <h2 id="original-title" className="text-sm font-semibold tracking-tight">
                    Original resume content
                  </h2>
                  {snippets.length === 0 ? (
                    <p className="text-secondary text-sm">Nothing in this resume can be improved on this tab.</p>
                  ) : (
                    <>
                      <SnippetPicker snippets={snippets} selectedId={snippet?.id} onSelect={setPickedSnippetId} applied={applied} />
                      <GlassButton variant="primary" loading={busy} disabled={needsRole} onClick={generate} leadingIcon={<Sparkles className="size-4" aria-hidden="true" />}>
                        {results.length ? 'Generate again' : 'Generate suggestions'}
                      </GlassButton>
                      {needsRole && <p className="text-xs text-[#ffd9a0]">Enter a target role above to get role-specific advice.</p>}
                    </>
                  )}
                </GlassPanel>

                <GlassPanel as="section" aria-labelledby="suggestions-title" variant="secondary" padding="md" className="space-y-4">
                  <h2 id="suggestions-title" className="text-sm font-semibold tracking-tight">
                    Suggestions
                  </h2>
                  <p role="status" aria-live="polite" className="sr-only">
                    {busy ? 'Generating suggestions' : results.length ? `${results.length} suggestion ready` : ''}
                  </p>
                  {busy && (
                    <div aria-hidden="true" className="space-y-3">
                      <Skeleton className="h-24 w-full rounded-2xl" />
                    </div>
                  )}
                  {suggest.isError && activeKey === snippetKey && !busy && <ErrorState title="Could not generate suggestions" message={describeApiError(suggest.error)} onRetry={generate} />}
                  {!busy && results.length === 0 && !(suggest.isError && activeKey === snippetKey) && (
                    <EmptyState icon={Sparkles} title="No suggestions yet" description="Choose some text on the left, then generate suggestions." />
                  )}
                  {results.map((suggestion) => {
                    const decision = state.decisions[suggestion.id]
                    if (!decision) return null
                    return (
                      <SuggestionCard
                        key={suggestion.id}
                        suggestion={suggestion}
                        decision={decision}
                        regenerating={busy}
                        onAccept={() => dispatch({ type: 'accept', suggestionId: suggestion.id })}
                        onReject={() => dispatch({ type: 'reject', suggestionId: suggestion.id })}
                        onEdit={(text) => dispatch({ type: 'edit', suggestionId: suggestion.id, text })}
                        onRegenerate={generate}
                      />
                    )
                  })}
                  {Object.keys(state.applied).length > 0 && (
                    <p className="text-muted text-xs">Accepted text stays in this workspace. Copy it into your resume file; saving back to your resume is not available yet.</p>
                  )}
                </GlassPanel>
              </div>
            )}
          </GlassTabs>
        </>
      )}
    </div>
  )
}
