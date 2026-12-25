import { HeroCanvas } from '~/components/home/canvas/HeroCanvas'
import { HomeHero } from '~/components/home/hero/HomeHero'
import { DesignForAiSection } from '~/components/home/design-for-ai/DesignForAiSection'
import { BentoSection } from '~/components/home/bento/BentoSection'
import { StepsSection } from '~/components/home/steps/StepsSection'
import { ChartsBand } from '~/components/home/charts-band/ChartsBand'
import { AccessibilitySection } from '~/components/home/accessibility/AccessibilitySection'
import { ShowcasesSection } from '~/components/home/showcases/ShowcasesSection'
import { WhatsNewSection } from '~/components/home/whats-new/WhatsNewSection'
import { ClosingSection } from '~/components/home/closing/ClosingSection'
import { SectionIndicator } from '~/components/home/section-indicator/SectionIndicator'
import { JsonLd } from '~/components/seo/JsonLd'
import { homeStructuredData } from '~/config/structuredData'

export default function Home() {
  return (
    <main id="main">
      <JsonLd data={homeStructuredData} />
      <HomeHero>
        <HeroCanvas />
      </HomeHero>
      <DesignForAiSection />
      <BentoSection />
      <StepsSection />
      <ChartsBand />
      <AccessibilitySection />
      <ShowcasesSection />
      <WhatsNewSection />
      <ClosingSection />
      <SectionIndicator
        className="max-xl:hidden"
        sections={[
          { target: 'home-hero', color: 'blue' },
          { target: 'design-for-ai', color: 'orange' },
          { target: 'foundations', color: 'violet' },
          { target: 'getting-started', color: 'teal' },
          { target: 'charts', color: 'green' },
          { target: 'accessibility', color: 'magenta' },
          { target: 'showcases', color: 'yellow' },
          { target: 'whats-new', color: 'lime' },
          { target: 'start-building', color: 'red' },
        ]}
      />
    </main>
  )
}
