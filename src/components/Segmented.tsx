interface Props<T extends string> {
  legend: string
  name: string
  value: T
  options: { value: T; label: string }[]
  onChange: (value: T) => void
}

/** A row of radio buttons drawn as one control. */
export function Segmented<T extends string>({ legend, name, value, options, onChange }: Props<T>) {
  return (
    <fieldset>
      <legend className="field-label">{legend}</legend>
      <div className="flex overflow-hidden rounded-full border-2 border-ink bg-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary-bright">
        {options.map((option) => (
          <label
            key={option.value}
            className="flex min-h-11 flex-auto cursor-pointer items-center justify-center border-l-2 border-ink px-2 text-center text-sm first:border-l-0 hover:bg-primary-tint has-checked:bg-primary has-checked:font-semibold has-checked:text-white"
          >
            <input
              type="radio"
              name={name}
              className="sr-only"
              checked={value === option.value}
              onChange={() => onChange(option.value)}
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
