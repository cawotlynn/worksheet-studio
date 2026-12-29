import { useState, type FormEvent } from 'react'
import { MAX_INSTRUCTION_LENGTH } from '../../shared/worksheet'

interface Props {
  busy: boolean
  /** Resolves to true when the request worked, so the text can be cleared. */
  onRefine: (instruction: string) => Promise<boolean>
}

export function RefineBar({ busy, onRefine }: Props) {
  const [instruction, setInstruction] = useState('')

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (busy || !instruction.trim()) return
    if (await onRefine(instruction.trim())) setInstruction('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        className="field min-w-0 rounded-full px-5 placeholder:text-muted"
        aria-label="Refine this worksheet"
        placeholder="Refine this worksheet, e.g. “Make Q3 harder”"
        value={instruction}
        maxLength={MAX_INSTRUCTION_LENGTH}
        readOnly={busy}
        onChange={(event) => setInstruction(event.target.value)}
      />
      <button type="submit" className="btn btn-secondary" disabled={busy || !instruction.trim()}>
        {busy ? 'Refining…' : 'Refine'}
      </button>
    </form>
  )
}
