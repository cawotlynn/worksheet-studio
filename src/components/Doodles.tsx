/** Decorative shapes, drawn as plain SVG. All are hidden from screen readers. */

const INK = 'var(--color-ink)'
const outline = { stroke: INK, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const

function burst(cx: number, cy: number, points: number, outer: number, inner: number): string {
  return Array.from({ length: points * 2 }, (_, index) => {
    const angle = (Math.PI * index) / points - Math.PI / 2
    const radius = index % 2 ? inner : outer
    return `${(cx + radius * Math.cos(angle)).toFixed(1)},${(cy + radius * Math.sin(angle)).toFixed(1)}`
  }).join(' ')
}

export function HeroDoodle({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 290" className={className} fill="none" {...outline}>
      {/* Smiling circle */}
      <circle cx="98" cy="86" r="66" fill="var(--color-cyan)" />
      <circle cx="78" cy="76" r="6" fill={INK} stroke="none" />
      <circle cx="118" cy="76" r="6" fill={INK} stroke="none" />
      <path d="M76 100c12 16 32 16 44 0" />
      {/* Burst */}
      <polygon points={burst(238, 76, 10, 58, 40)} fill="var(--color-yellow)" />
      <path d="M238 60v32M222 76h32" />
      {/* Arch */}
      <path d="M22 270v-42a58 58 0 0 1 116 0v42h-32v-42a26 26 0 0 0-52 0v42z" fill="var(--color-pink)" />
      {/* Quarter circle and its ruler marks */}
      <path d="M172 270V154a116 116 0 0 1 116 116z" fill="var(--color-primary-bright)" />
      <path d="M172 246h14M172 222h22M172 198h14M196 270v-14M220 270v-22M244 270v-14" />
      {/* Loose bits */}
      <path d="M262 164c10-12 18 12 28 0s18 12 26 2" />
      <circle cx="160" cy="16" r="8" fill="var(--color-pink)" />
      <circle cx="14" cy="164" r="8" fill="var(--color-yellow)" />
    </svg>
  )
}

/** One picture per starter card: a fraction, a parabola and a leaf. */
const STARTER_SHAPES = [
  <g key="fraction">
    <circle cx="32" cy="32" r="25" fill="#fff" />
    <path d="M32 32V7a25 25 0 0 1 25 25z" fill="var(--color-primary-bright)" />
    <path d="M32 7v50M7 32h50" />
  </g>,
  <g key="parabola">
    <rect x="6" y="6" width="52" height="52" rx="12" fill="#fff" />
    <path d="M14 44h36M32 14v36" strokeWidth="2.5" />
    <path d="M17 17c5 36 25 36 30 0" stroke="var(--color-primary)" strokeWidth="5" />
  </g>,
  <g key="leaf">
    <path d="M10 54C4 24 26 8 56 10c2 30-14 52-46 44z" fill="#fff" />
    <path d="M10 54 40 26M24 41V29M24 41h13" />
  </g>,
]

export function StarterDoodle({ index }: { index: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" className="size-16" fill="none" {...outline} strokeWidth={3.5}>
      {STARTER_SHAPES[index % STARTER_SHAPES.length]}
    </svg>
  )
}
