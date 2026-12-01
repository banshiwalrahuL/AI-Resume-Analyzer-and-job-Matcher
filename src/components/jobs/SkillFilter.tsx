import { TagInput } from '@/components/ui/TagInput'

interface SkillFilterProps {
  skills: string[]
  onChange: (skills: string[]) => void
}

/** Add skills as removable chips. A job must list every selected skill to match. */
export function SkillFilter({ skills, onChange }: SkillFilterProps) {
  return (
    <TagInput
      label="Skills"
      placeholder="e.g. React"
      values={skills}
      onChange={onChange}
      addLabel="Add skill filter"
      removeLabel={(skill) => `Remove skill ${skill}`}
      listLabel="Selected skills"
    />
  )
}
