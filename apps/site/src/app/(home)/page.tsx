import { HeroCanvas } from '~/components/home/canvas/HeroCanvas'
import { HomeHero } from '~/components/home/HomeHero'

export default function Home() {
  return (
    <main id="main">
      <HomeHero>
        <HeroCanvas />
      </HomeHero>
    </main>
  )
}
