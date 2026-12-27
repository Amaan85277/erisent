'use client'

import { useEffect, useRef } from 'react'

/** Three sine waves, 120 degrees apart like a three-phase supply. */
const waves = ['r', 'y', 'b'].map((phase, k) => {
  let d = ''
  for (let x = 0; x <= 2400; x += 10) {
    const y = 50 - 40 * Math.sin((x / 300) * Math.PI * 2 - (k * Math.PI * 2) / 3)
    d += `${x ? 'L' : 'M'}${x} ${y.toFixed(1)}`
  }
  return { phase, d }
})

export default function PhaseWave() {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const shift = (window.scrollY * 0.6) % 300
        if (ref.current) ref.current.style.transform = `translateX(${-shift / 24}%)`
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="wave" aria-hidden="true">
      <svg ref={ref} viewBox="0 0 2400 100" preserveAspectRatio="none">
        {waves.map(({ phase, d }) => (
          <path key={phase} d={d} stroke={`var(--phase-${phase})`} />
        ))}
      </svg>
    </div>
  )
}
