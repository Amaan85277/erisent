'use client'

import { useState } from 'react'
import Link from 'next/link'
import { solutions } from '@/lib/solutions'
import { ArrowIcon } from '@/components/ui/Icons'
import Photo from '@/components/ui/Photo'

export default function SolutionsIndex() {
  const [active, setActive] = useState(0)

  return (
    <section className="band index">
      <h2>Our Solutions</h2>
      <div className="index-grid">
        <ul>
          {solutions.map((solution, i) => (
            <li key={solution.id}>
              <Link
                href={`/solutions#${solution.id}`}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <Photo name={solution.photo} alt="" sizes="104px" />
                {solution.title}
                <ArrowIcon />
              </Link>
            </li>
          ))}
        </ul>
        <div className="preview" aria-hidden="true">
          {solutions.map((solution, i) => (
            <Photo
              key={solution.id}
              name={solution.photo}
              alt=""
              fill
              sizes="(max-width: 960px) 1px, 45vw"
              className={[i === active && 'on', solution.showWhole && 'fit'].filter(Boolean).join(' ')}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
