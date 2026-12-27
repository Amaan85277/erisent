'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { solutions } from '@/lib/solutions'
import { ArrowIcon } from '@/components/ui/Icons'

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
                <Image src={solution.image} alt="" sizes="104px" />
                {solution.title}
                <ArrowIcon />
              </Link>
            </li>
          ))}
        </ul>
        <div className="preview" aria-hidden="true">
          {solutions.map((solution, i) => (
            <Image
              key={solution.id}
              src={solution.image}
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
