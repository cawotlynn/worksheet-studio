export type View = 'create' | 'library'

interface Props {
  title: string
  view: View
  /** Null while unknown. */
  live: boolean | null
  onViewChange: (view: View) => void
}

export function Header({ title, view, live, onViewChange }: Props) {
  return (
    <header className="top-0 z-10 border-b-2 border-ink bg-white lg:sticky print:hidden">
      <div className="flex flex-wrap items-center gap-x-8 px-4 sm:px-6 lg:h-16">
        <p className="flex items-center gap-2.5 py-3 font-display text-xl font-semibold">
          <img src="/favicon.svg" alt="" className="size-8" />
          {title}
        </p>
        <nav aria-label="Main" className="flex gap-1 max-sm:-ml-2 max-sm:pb-3">
          {(['create', 'library'] as const).map((name) => (
            <button
              key={name}
              type="button"
              aria-current={view === name ? 'page' : undefined}
              className="min-h-10 rounded-full border-2 border-transparent px-4 text-sm font-semibold hover:bg-primary-tint aria-[current=page]:border-ink aria-[current=page]:bg-primary-soft"
              onClick={() => onViewChange(name)}
            >
              {name === 'create' ? 'Create' : 'Library'}
            </button>
          ))}
        </nav>
        {live !== null && (
          <p
            className={`badge ml-auto gap-2 max-sm:mb-3 ${live ? 'bg-cyan' : 'bg-yellow'}`}
            title={live ? 'Worksheets are written for you by an AI model' : 'Showing prepared sample worksheets'}
          >
            <span aria-hidden="true" className="size-2 rounded-full bg-ink" />
            {live ? 'AI Live' : 'Demo Mode'}
          </p>
        )}
      </div>
    </header>
  )
}
