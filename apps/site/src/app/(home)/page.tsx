import { HeroCanvas } from '~/components/home/canvas/HeroCanvas'
import { HomeHero } from '~/components/home/hero/HomeHero'
import { DesignForAiSection } from '~/components/home/design-for-ai/DesignForAiSection'
import { BentoSection } from '~/components/home/bento/BentoSection'

export default function Home() {
  return (
    <main id="main">
      <HomeHero>
        <HeroCanvas />
      </HomeHero>
      <DesignForAiSection />
      <BentoSection />
    </main>
  )
}
