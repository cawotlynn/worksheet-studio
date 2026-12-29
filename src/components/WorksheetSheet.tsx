import { sheetLanguages, type LanguageCode, type Question, type Worksheet, type WorksheetRequest } from '../../shared/worksheet'
import { HTML_LANG, sheetHeading, sheetLabels, TRUE_FALSE, type SheetLabels } from '../lib/labels'

interface Props {
  worksheet: Worksheet
  details: WorksheetRequest
  showAnswers: boolean
}

interface Languages {
  questions: LanguageCode
  notes: LanguageCode
  translation: LanguageCode | null
}

/** The handout itself. This is the only part of the page that prints. */
export function WorksheetSheet({ worksheet, details, showAnswers }: Props) {
  const languages: Languages = sheetLanguages(details.subject, details.language)
  const labels = sheetLabels(languages.notes, languages.translation)

  return (
    <article lang={HTML_LANG[languages.notes]} className="sheet min-h-[297mm]">
      <header>
        <p className="text-sm text-muted">
          {sheetHeading(details.subject, details.grade, languages.notes)}
          {showAnswers && <strong className="ml-3 font-semibold text-ink">{labels.answerKey}</strong>}
        </p>
        <h2 lang={HTML_LANG[languages.questions]} className="mt-1 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl print:text-3xl">
          {worksheet.title}
          <Translation text={worksheet.titleTranslation} original={worksheet.title} language={languages.translation} className="mt-1 text-xl font-medium tracking-normal text-muted sm:text-2xl print:text-xl" />
        </h2>
        {!showAnswers && (
          <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-4 text-sm sm:grid-cols-[2fr_1fr] print:grid-cols-[2fr_1fr]">
            <WriteIn label={labels.name} />
            <WriteIn label={labels.className} />
            <WriteIn label={labels.date} />
            <WriteIn label={labels.score} suffix={`/ ${worksheet.questions.length}`} />
          </div>
        )}
      </header>

      <section className="keep-together mt-8 border-t border-line pt-6 print:mt-5 print:pt-4">
        <h3 className="text-lg font-bold">{labels.objectives}</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 leading-relaxed">
          {worksheet.learningObjectives.map((objective, index) => (
            <li key={index}>
              {objective}
              <Translation text={worksheet.learningObjectivesTranslation?.[index]} original={objective} language={languages.translation} />
            </li>
          ))}
        </ul>
      </section>

      <section className="keep-together mt-6 print:mt-4">
        <h3 className="text-lg font-bold">{labels.summary}</h3>
        <p className="mt-2 max-w-[70ch] leading-relaxed whitespace-pre-line">
          {worksheet.lessonSummary}
          <Translation text={worksheet.lessonSummaryTranslation} original={worksheet.lessonSummary} language={languages.translation} className="mt-1.5" />
        </p>
      </section>

      <section className="mt-8 border-t border-line pt-6 print:mt-5 print:pt-4">
        <h3 className="text-lg font-bold">{labels.questions}</h3>
        <ol className="mt-4 space-y-8 print:mt-3 print:space-y-5">
          {worksheet.questions.map((question) => (
            <QuestionItem key={question.number} question={question} labels={labels} languages={languages} showAnswers={showAnswers} />
          ))}
        </ol>
      </section>
    </article>
  )
}

/** The second language, on its own line. Skipped when it would repeat the original. */
function Translation({ text, original, language, className = '' }: {
  text: string | undefined
  original: string
  language: LanguageCode | null
  className?: string
}) {
  if (!text || !language || text === original) return null
  return <span lang={HTML_LANG[language]} className={`block text-muted ${className}`}>{text}</span>
}

function WriteIn({ label, suffix }: { label: string; suffix?: string }) {
  return (
    <div className="flex items-end gap-2">
      <span className="shrink-0">{label}</span>
      <span className="h-6 flex-1 border-b border-stone-400" />
      {suffix && <span className="shrink-0">{suffix}</span>}
    </div>
  )
}

function QuestionItem({ question, labels, languages, showAnswers }: {
  question: Question
  labels: SheetLabels
  languages: Languages
  showAnswers: boolean
}) {
  const { translation } = languages
  const multipleChoice = question.type === 'multiple_choice'
  const options = multipleChoice ? question.options : question.type === 'true_false' ? TRUE_FALSE[languages.questions] : undefined
  const translatedOptions = multipleChoice ? question.optionsTranslation : translation ? TRUE_FALSE[translation] : undefined
  const stacked = options?.some((option) => option.length > 28)

  return (
    <li className="keep-together grid grid-cols-[2.25rem_1fr]">
      <span className="leading-relaxed font-semibold tabular-nums">{question.number}.</span>
      <div className="min-w-0">
        <p lang={HTML_LANG[languages.questions]} className="leading-relaxed whitespace-pre-line">
          {question.prompt}
          <Translation text={question.promptTranslation} original={question.prompt} language={translation} />
        </p>

        {options && (
          <ul lang={HTML_LANG[languages.questions]} className={`mt-3 grid gap-x-6 gap-y-2.5 print:mt-2 print:gap-y-1.5 ${stacked ? '' : 'grid-cols-2'}`}>
            {options.map((option, index) => (
              <li key={index} className="flex gap-2.5">
                {multipleChoice ? (
                  <span className="font-medium">{String.fromCharCode(65 + index)}.</span>
                ) : (
                  <span className="mt-1 size-4 shrink-0 border border-ink" aria-hidden="true" />
                )}
                <span className="min-w-0">
                  {option}
                  <Translation text={translatedOptions?.[index]} original={option} language={translation} />
                </span>
              </li>
            ))}
          </ul>
        )}

        {question.hint && (
          <p className="mt-2 text-[0.9375rem] leading-relaxed">
            <span className="font-semibold">{labels.hint}: </span>
            {question.hint}
            <Translation text={question.hintTranslation} original={question.hint} language={translation} />
          </p>
        )}

        {!options && !showAnswers && (
          <div aria-hidden="true">
            {Array.from({ length: question.type === 'long_answer' ? 4 : 1 }, (_, line) => <div key={line} className="ruled-line" />)}
          </div>
        )}

        {showAnswers && (
          <dl className="mt-3 space-y-1.5 rounded-md bg-primary-tint px-4 py-3 text-[0.9375rem] leading-relaxed print:mt-2 print:space-y-0.5 print:border print:border-stone-300 print:bg-white print:px-3 print:py-2">
            <div>
              <dt className="inline font-semibold">{labels.answer}: </dt>
              <dd lang={HTML_LANG[languages.questions]} className="inline font-medium whitespace-pre-line">
                {answerLetter(question)}{question.answer}
                <Translation text={question.answerTranslation} original={question.answer} language={translation} className="font-normal" />
              </dd>
            </div>
            <div>
              <dt className="inline font-semibold">{labels.explanation}: </dt>
              <dd className="inline whitespace-pre-line">
                {question.explanation}
                <Translation text={question.explanationTranslation} original={question.explanation} language={translation} />
              </dd>
            </div>
          </dl>
        )}
      </div>
    </li>
  )
}

/** Adds the option letter to multiple choice answers, e.g. "C. 1/4". */
function answerLetter(question: Question): string {
  const index = question.type === 'multiple_choice' ? (question.options?.indexOf(question.answer) ?? -1) : -1
  return index < 0 ? '' : `${String.fromCharCode(65 + index)}. `
}
