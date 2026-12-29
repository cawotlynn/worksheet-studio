import type { Subject } from '../../shared/syllabus'
import { MAX_NOTES_LENGTH } from '../../shared/worksheet'
import { WEAKNESSES } from '../lib/presets'

interface Props {
  subject: Subject
  value: string
  onChange: (value: string) => void
}

/** Tags are plain text in the notes, one per line, so tutors can edit them afterwards. */
export function StudentNotes({ subject, value, onChange }: Props) {
  const lines = value.split('\n')

  function toggle(tag: string) {
    const next = lines.includes(tag)
      ? lines.filter((line) => line !== tag).join('\n')
      : value.trim() ? `${value.trimEnd()}\n${tag}` : tag
    if (next.length <= MAX_NOTES_LENGTH) onChange(next)
  }

  return (
    <div>
      <label htmlFor="student-notes" className="field-label">Tailor to student (optional)</label>
      <textarea
        id="student-notes"
        className="field block min-h-20 resize-y placeholder:text-muted"
        rows={3}
        maxLength={MAX_NOTES_LENGTH}
        placeholder="e.g. adds the denominators when adding fractions"
        aria-describedby="student-notes-help"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <div role="group" aria-label="Common weaknesses" className="mt-2 flex flex-wrap gap-1.5">
        {WEAKNESSES[subject].map((tag) => (
          <button key={tag} type="button" className="chip" aria-pressed={lines.includes(tag)} onClick={() => toggle(tag)}>{tag}</button>
        ))}
      </div>
      <p id="student-notes-help" className="mt-2 text-[0.8125rem] leading-relaxed text-muted">
        Not printed or saved. Please leave out the student’s name.
      </p>
    </div>
  )
}
