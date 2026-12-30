import { useState, type FormEvent } from 'react'
import { GRADES, subjectsFor, type Grade, type Subject } from '../../shared/syllabus'
import { DIFFICULTIES, MAX_QUESTIONS, MIN_QUESTIONS, type WorksheetRequest } from '../../shared/worksheet'
import { languageOptions } from '../lib/labels'
import { Segmented } from './Segmented'
import { StudentNotes } from './StudentNotes'
import { TopicPicker, withCustomTopic } from './TopicPicker'

const TAUGHT_IN: Partial<Record<Subject, string>> = {
  English: 'English',
  'Bahasa Melayu': 'Bahasa Melayu',
  Mandarin: '中文',
}

interface Props {
  value: WorksheetRequest
  busy: boolean
  onChange: (value: WorksheetRequest) => void
  onSubmit: (value: WorksheetRequest) => void
}

export function GeneratorForm({ value, busy, onChange, onSubmit }: Props) {
  const [topicsMissing, setTopicsMissing] = useState(false)
  const [customTopic, setCustomTopic] = useState('')
  const subjects = subjectsFor(value.grade)
  const taughtIn = TAUGHT_IN[value.subject]

  function update(changes: Partial<WorksheetRequest>) {
    setTopicsMissing(false)
    onChange({ ...value, ...changes })
  }

  function changeGrade(grade: Grade) {
    const allowed = subjectsFor(grade)
    update({ grade, subject: allowed.includes(value.subject) ? value.subject : allowed[0], topics: [] })
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    // Include a custom topic that was typed but not added.
    const topics = withCustomTopic(value.topics, customTopic)
    if (topics.length === 0) {
      setTopicsMissing(true)
      document.getElementById('first-topic')?.focus()
      return
    }
    const request = { ...value, topics }
    setCustomTopic('')
    onChange(request)
    onSubmit(request)
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="space-y-6 px-4 pt-6 pb-6 sm:px-6">
        <h1 className="font-display text-3xl font-semibold">New worksheet</h1>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="grade" className="field-label">Grade level</label>
            <select id="grade" className="field" value={value.grade} onChange={(e) => changeGrade(e.target.value as Grade)}>
              {[['Primary', 'KSSR'], ['Form', 'KSSM']].map(([level, syllabus]) => (
                <optgroup key={level} label={`${level === 'Form' ? 'Secondary' : level} (${syllabus})`}>
                  {GRADES.filter((grade) => grade.startsWith(level)).map((grade) => <option key={grade}>{grade}</option>)}
                </optgroup>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="subject" className="field-label">Subject</label>
            <select id="subject" className="field" value={value.subject} onChange={(e) => update({ subject: e.target.value as Subject, topics: [] })}>
              {subjects.map((subject) => <option key={subject}>{subject}</option>)}
            </select>
          </div>
        </div>

        <TopicPicker
          grade={value.grade}
          subject={value.subject}
          selected={value.topics}
          customTopic={customTopic}
          missing={topicsMissing}
          onChange={(topics) => update({ topics })}
          onCustomTopicChange={setCustomTopic}
        />

        <div>
          <Segmented
            legend="Language"
            name="language"
            value={value.language}
            options={languageOptions(value.subject)}
            onChange={(language) => update({ language })}
          />
          {taughtIn && (
            <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted">
              {value.language === 'bilingual'
                ? `Everything is in ${taughtIn}, with a translation beneath it.`
                : `Questions stay in ${taughtIn}. This sets the language of the notes and explanations.`}
            </p>
          )}
        </div>

        <Segmented
          legend="Difficulty"
          name="difficulty"
          value={value.difficulty}
          options={DIFFICULTIES.map((difficulty) => ({ value: difficulty, label: difficulty }))}
          onChange={(difficulty) => update({ difficulty })}
        />

        <div>
          <div className="flex items-baseline justify-between">
            <label htmlFor="count" className="field-label">Number of questions</label>
            <output htmlFor="count" className="text-sm font-medium tabular-nums">{value.questionCount}</output>
          </div>
          <input
            id="count"
            type="range"
            className="h-8 w-full accent-primary"
            min={MIN_QUESTIONS}
            max={MAX_QUESTIONS}
            value={value.questionCount}
            onChange={(e) => update({ questionCount: Number(e.target.value) })}
          />
        </div>

        <StudentNotes subject={value.subject} value={value.studentNotes ?? ''} onChange={(studentNotes) => update({ studentNotes })} />
      </div>

      <div className="border-t-2 border-ink bg-white px-4 py-4 sm:px-6 lg:sticky lg:bottom-0">
        <button type="submit" className="btn btn-primary w-full gap-2" disabled={busy}>
          {busy && (
            <span
              aria-hidden="true"
              className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none"
            />
          )}
          {busy ? 'Generating…' : 'Create worksheet'}
        </button>
      </div>
    </form>
  )
}
