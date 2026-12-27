'use client'

import { useEffect, useState, type CSSProperties } from 'react'

const lamps = [
  { phrase: 'Efficient Industrial Control Panels', colour: 'var(--phase-r)' },
  { phrase: 'Reliable Electrical Solutions', colour: 'var(--phase-y)' },
  { phrase: 'Engineered for Performance', colour: 'var(--phase-b)' },
]

/** Rotating phrases with a pilot lamp for each. Choosing a lamp holds its phrase. */
export default function HeroPhrases() {
  const [{ active, previous }, setPhrase] = useState({ active: 0, previous: -1 })
  const [held, setHeld] = useState(false)

  const show = (next: (current: number) => number) =>
    setPhrase((state) => {
      const target = next(state.active)
      return target === state.active ? state : { active: target, previous: state.active }
    })

  useEffect(() => {
    if (held || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => show((n) => (n + 1) % lamps.length), 3000)
    return () => clearInterval(timer)
  }, [held])

  return (
    <div>
      <div className="deliver">
        Delivering{' '}
        <span className="phrases">
          {lamps.map(({ phrase }, i) => (
            <span
              key={phrase}
              className={i === active ? 'on' : i === previous ? 'was' : undefined}
              aria-hidden={i !== active}
            >
              {phrase}
            </span>
          ))}
        </span>{' '}
        for industrial applications.
      </div>
      <div className="lamps">
        {lamps.map(({ phrase, colour }, i) => (
          <button
            key={phrase}
            type="button"
            aria-pressed={i === active}
            aria-label={phrase}
            onClick={() => {
              show(() => i)
              setHeld(true)
            }}
          >
            <i style={{ '--c': colour } as CSSProperties} />
          </button>
        ))}
      </div>
    </div>
  )
}
