import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { TagInput } from './TagInput'

function Harness({ initial = [] as string[] }) {
  const [values, setValues] = useState(initial)
  return <TagInput label="Skills" values={values} onChange={setValues} addLabel="Add skill" removeLabel={(v) => `Remove ${v}`} listLabel="Your skills" />
}

describe('TagInput', () => {
  it('adds with Enter and the button, trims input and ignores duplicates', async () => {
    render(<Harness />)
    await userEvent.type(screen.getByLabelText('Skills'), '  React {Enter}')
    await userEvent.type(screen.getByLabelText('Skills'), 'react')
    await userEvent.click(screen.getByRole('button', { name: 'Add skill' }))
    await userEvent.type(screen.getByLabelText('Skills'), 'Git')
    await userEvent.click(screen.getByRole('button', { name: 'Add skill' }))
    const items = screen.getAllByRole('listitem')
    expect(items.map((i) => i.textContent)).toEqual(['React', 'Git'])
  })

  it('removes a value', async () => {
    render(<Harness initial={['React', 'Git']} />)
    await userEvent.click(screen.getByRole('button', { name: 'Remove React' }))
    expect(screen.queryByText('React')).not.toBeInTheDocument()
    expect(screen.getByText('Git')).toBeInTheDocument()
  })
})
