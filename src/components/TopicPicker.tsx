import type { KeyboardEvent } from 'react'
import { topicsFor, type Grade, type Subject } from '../../shared/syllabus'
import { MAX_TOPIC_LENGTH, MAX_TOPICS } from '../../shared/worksheet'

interface Props {
  grade: Grade
  subject: Subject
  selected: string[]
  customTopic: string
  missing: boolean
  onChange: (topics: string[]) => void
  onCustomTopicChange: (value: string) => void
}

/** Adds a typed topic unless it is blank, a repeat, or over the limit. */
export function withCustomTopic(topics: string[], customTopic: string): string[] {
  const topic = customTopic.trim()
  const repeat = topics.some((existing) => existing.toLowerCase() === topic.toLowerCase())
  return !topic || repeat || topics.length >= MAX_TOPICS ? topics : [...topics, topic]
}

export function TopicPicker({ grade, subject, selected, customTopic, missing, onChange, onCustomTopicChange }: Props) {
  const standard = topicsFor(grade, subject)
  const custom = selected.filter((topic) => !standard.includes(topic))
  const full = selected.length >= MAX_TOPICS

  function toggle(topic: string) {
    onChange(selected.includes(topic) ? selected.filter((other) => other !== topic) : [...selected, topic])
  }

  function addCustom() {
    onChange(withCustomTopic(selected, customTopic))
    onCustomTopicChange('')
  }

  function handleKeyDown(event: KeyboardEvent) {
    // Enter that confirms Chinese input should not add the topic.
    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return
    event.preventDefault()
    if (!full) addCustom()
  }

  return (
    <fieldset aria-describedby={missing ? 'topics-error' : undefined}>
      <div className="flex items-baseline justify-between">
        <legend className="field-label float-left">Topics</legend>
        <p className="text-sm text-muted tabular-nums">{selected.length ? `${selected.length} of ${MAX_TOPICS} chosen` : 'Choose one or more'}</p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {[...standard, ...custom].map((topic, index) => (
          <button
            key={topic}
            id={index === 0 ? 'first-topic' : undefined}
            type="button"
            className="chip chip-topic"
            aria-pressed={selected.includes(topic)}
            disabled={full && !selected.includes(topic)}
            onClick={() => toggle(topic)}
          >
            {topic}
          </button>
        ))}
      </div>
      <div className="mt-2.5 flex gap-2">
        <input
          className="field min-w-0 rounded-full px-4 placeholder:text-muted"
          aria-label="Custom topic"
          placeholder="+ Custom topic"
          value={customTopic}
          maxLength={MAX_TOPIC_LENGTH}
          disabled={full}
          onChange={(event) => onCustomTopicChange(event.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button type="button" className="btn btn-secondary" disabled={full || !customTopic.trim()} onClick={addCustom}>Add</button>
      </div>
      {missing && <p id="topics-error" role="alert" className="mt-1.5 text-sm font-medium text-danger">Choose at least one topic.</p>}
    </fieldset>
  )
}
