import { aboutMetadata } from '@/seo/metadata'
import type { Metadata } from 'next'
import AboutCompany from '@/components/sections/AboutCompany'
import NextSteps from '@/components/sections/NextSteps'
// import DirectorSection from '@/components/sections/DirectorSection'

export const metadata: Metadata = aboutMetadata

export default function AboutPage() {
  return (
    <div className="page">
      <AboutCompany />
      {/* <DirectorSection /> */}
      <NextSteps shaded />
    </div>
  )
}
