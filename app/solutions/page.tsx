import { solutionsMetadata } from '@/seo/metadata'
import type { Metadata } from 'next'
import SolutionsList from '@/components/sections/SolutionsList'
import NextSteps from '@/components/sections/NextSteps'

export const metadata: Metadata = solutionsMetadata

export default function SolutionsPage() {
  return (
    <div className="page">
      <SolutionsList />
      <NextSteps shaded />
    </div>
  )
}
