'use client'

import { useEffect, useState, type CSSProperties } from 'react'

const lamps = [
  { phrase: 'Efficient Industrial Control Panels', colour: 'var(--phase-r)' },
  { phrase: 'Reliable Electrical Solutions', colour: 'var(--phase-y)' },
  { phrase: 'Engineered for Performance', colour: 'var(--phase-b)' },
]

/** Rotating phrases with a pilot lamp for each. Choosing a lamp holds its phrase. */
export default function HeroPhrases() {
  const [active, setActive] = useState(0)
  const [held, setHeld] = useState(false)

  useEffect(() => {
    if (held || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => setActive((n) => (n + 1) % lamps.length), 3000)
    return () => clearInterval(timer)
  }, [held])

  return (
    <div>
      <div className="deliver">
        Delivering{' '}
        <span className="phrases">
          {lamps.map(({ phrase }, i) => (
            <span key={phrase} className={i === active ? 'on' : undefined} aria-hidden={i !== active}>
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
              setActive(i)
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
