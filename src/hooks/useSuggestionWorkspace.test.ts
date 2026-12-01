import type { ImprovementSuggestion } from '@/types'
import { initialWorkspaceState, workspaceReducer } from './useSuggestionWorkspace'

const suggestion = (id: string, text = 'New text'): ImprovementSuggestion => ({ id, kind: 'summary', originalText: 'Old', suggestedText: text, rationale: 'why' })

const loaded = (id = 's1') => workspaceReducer(initialWorkspaceState, { type: 'loaded', snippetKey: 'summary:summary', suggestions: [suggestion(id)] })

describe('workspaceReducer', () => {
  it('starts every suggestion as pending and applies nothing automatically', () => {
    const state = loaded()
    expect(state.decisions['s1']).toMatchObject({ status: 'pending', text: 'New text' })
    expect(state.applied).toEqual({})
  })

  it('applies text only when accepted', () => {
    const state = workspaceReducer(loaded(), { type: 'accept', suggestionId: 's1' })
    expect(state.decisions['s1']?.status).toBe('accepted')
    expect(state.applied['summary:summary']).toBe('New text')
  })

  it('un-applies text when an accepted suggestion is rejected', () => {
    const state = workspaceReducer(workspaceReducer(loaded(), { type: 'accept', suggestionId: 's1' }), { type: 'reject', suggestionId: 's1' })
    expect(state.decisions['s1']?.status).toBe('rejected')
    expect(state.applied).toEqual({})
  })

  it('keeps an accepted suggestion in sync with edits', () => {
    const accepted = workspaceReducer(loaded(), { type: 'accept', suggestionId: 's1' })
    const edited = workspaceReducer(accepted, { type: 'edit', suggestionId: 's1', text: 'My own words' })
    expect(edited.applied['summary:summary']).toBe('My own words')
    const pendingEdit = workspaceReducer(loaded(), { type: 'edit', suggestionId: 's1', text: 'Draft' })
    expect(pendingEdit.applied).toEqual({})
  })

  it('replaces earlier suggestions and their decisions when regenerated', () => {
    const regenerated = workspaceReducer(loaded('s1'), { type: 'loaded', snippetKey: 'summary:summary', suggestions: [suggestion('s2', 'Other')] })
    expect(regenerated.decisions['s1']).toBeUndefined()
    expect(regenerated.decisions['s2']?.text).toBe('Other')
    expect(regenerated.suggestions['summary:summary']).toHaveLength(1)
  })

  it('ignores actions for unknown suggestions and resets', () => {
    expect(workspaceReducer(loaded(), { type: 'accept', suggestionId: 'nope' })).toEqual(loaded())
    expect(workspaceReducer(loaded(), { type: 'reset' })).toEqual(initialWorkspaceState)
  })
})
