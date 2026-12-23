import { HeroCanvas } from '~/components/home/canvas/HeroCanvas'
import { HomeHero } from '~/components/home/hero/HomeHero'
import { DesignForAiSection } from '~/components/home/design-for-ai/DesignForAiSection'
import { BentoSection } from '~/components/home/bento/BentoSection'
import { StepsSection } from '~/components/home/steps/StepsSection'
import { ChartsBand } from '~/components/home/charts-band/ChartsBand'
import { AccessibilitySection } from '~/components/home/accessibility/AccessibilitySection'

export default function Home() {
  return (
    <main id="main">
      <HomeHero>
        <HeroCanvas />
      </HomeHero>
      <DesignForAiSection />
      <BentoSection />
      <StepsSection />
      <ChartsBand />
      <AccessibilitySection />
    </main>
  )
}
