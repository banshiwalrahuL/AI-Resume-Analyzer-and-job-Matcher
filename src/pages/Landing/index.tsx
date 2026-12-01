import { usePageTitle } from '@/hooks/usePageTitle'
import { BRAND_TAGLINE } from '@/constants/brand'
import { Benefits } from './sections/Benefits'
import { Features } from './sections/Features'
import { FinalCta } from './sections/FinalCta'
import { Hero } from './sections/Hero'
import { HowItWorks } from './sections/HowItWorks'
import { ProductPreview } from './sections/ProductPreview'

export default function LandingPage() {
  usePageTitle(BRAND_TAGLINE)
  return (
    <>
      <Hero />
      <ProductPreview />
      <Features />
      <HowItWorks />
      <Benefits />
      <FinalCta />
    </>
  )
}
