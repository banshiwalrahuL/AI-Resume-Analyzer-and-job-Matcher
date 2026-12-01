import { useReducer } from 'react'
import type { ImprovementSuggestion } from '@/types'

export type DecisionStatus = 'pending' | 'accepted' | 'rejected'

export interface Decision {
  status: DecisionStatus
  /** Current text; the user may edit it before or after accepting. */
  text: string
  snippetKey: string
}

export interface WorkspaceState {
  /** Suggestions per snippet key (`${kind}:${snippetId}`). */
  suggestions: Record<string, ImprovementSuggestion[]>
  decisions: Record<string, Decision>
  /** Text the user accepted per snippet key. Never changes without an explicit accept. */
  applied: Record<string, string>
}

export type WorkspaceAction =
  | { type: 'loaded'; snippetKey: string; suggestions: ImprovementSuggestion[] }
  | { type: 'accept'; suggestionId: string }
  | { type: 'reject'; suggestionId: string }
  | { type: 'edit'; suggestionId: string; text: string }
  | { type: 'reset' }

export const initialWorkspaceState: WorkspaceState = { suggestions: {}, decisions: {}, applied: {} }

export function workspaceReducer(state: WorkspaceState, action: WorkspaceAction): WorkspaceState {
  switch (action.type) {
    case 'loaded': {
      // Regenerating replaces earlier suggestions (and their decisions) for the same snippet.
      const decisions = { ...state.decisions }
      for (const old of state.suggestions[action.snippetKey] ?? []) delete decisions[old.id]
      for (const s of action.suggestions) decisions[s.id] = { status: 'pending', text: s.suggestedText, snippetKey: action.snippetKey }
      return { ...state, suggestions: { ...state.suggestions, [action.snippetKey]: action.suggestions }, decisions }
    }
    case 'accept': {
      const decision = state.decisions[action.suggestionId]
      if (!decision) return state
      return {
        ...state,
        decisions: { ...state.decisions, [action.suggestionId]: { ...decision, status: 'accepted' } },
        applied: { ...state.applied, [decision.snippetKey]: decision.text },
      }
    }
    case 'reject': {
      const decision = state.decisions[action.suggestionId]
      if (!decision) return state
      const applied = { ...state.applied }
      if (decision.status === 'accepted') delete applied[decision.snippetKey]
      return { ...state, decisions: { ...state.decisions, [action.suggestionId]: { ...decision, status: 'rejected' } }, applied }
    }
    case 'edit': {
      const decision = state.decisions[action.suggestionId]
      if (!decision) return state
      const applied = decision.status === 'accepted' ? { ...state.applied, [decision.snippetKey]: action.text } : state.applied
      return { ...state, decisions: { ...state.decisions, [action.suggestionId]: { ...decision, text: action.text } }, applied }
    }
    case 'reset':
      return initialWorkspaceState
  }
}

export function useSuggestionWorkspace() {
  return useReducer(workspaceReducer, initialWorkspaceState)
}
