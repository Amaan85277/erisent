import { homeMetadata } from '@/seo/metadata'
import type { Metadata } from 'next'
import HomeHero from '@/components/sections/HomeHero'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import SolutionsIndex from '@/components/sections/SolutionsIndex'
import NextSteps from '@/components/sections/NextSteps'
import PhaseWave from '@/components/ui/PhaseWave'
// import Clients from '@/components/sections/Clients'

export const metadata: Metadata = homeMetadata

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <WhyChooseUs />
      {/* <Clients /> */}
      <SolutionsIndex />
      <PhaseWave />
      <NextSteps />
    </>
  )
}
