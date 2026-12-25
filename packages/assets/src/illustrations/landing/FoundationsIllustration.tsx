import React from 'react'
import { Canvas, Draw, Sparkle, Tile } from '@assets/illustrations/_parts'

export const FoundationsIllustration: React.FC = () => (
  <Canvas>
    <Tile
      x={20}
      y={18}
      size={142}
      fill="var(--background-color-ds-accent-violet-bolder)"
      at={0}
    >
      <Draw
        path="M30 4 C 30 4, 8 28, 8 40 A 22 22 0 0 0 52 40 C 52 28, 30 4, 30 4 Z"
        at={300}
      />
      <Draw path="M20 42 A 10 10 0 0 0 30 52" at={700} />
    </Tile>
    <Tile
      x={194}
      y={6}
      size={124}
      fill="var(--background-color-ds-accent-orange-bolder)"
      at={150}
    >
      <Draw path="M2 52 L16 10 L30 52 M8 36 H24" at={450} />
      <Draw path="M56 36 A 10 10 0 1 0 56 37 M56 26 V52" at={850} />
    </Tile>
    <Tile
      x={180}
      y={128}
      size={140}
      fill="var(--background-color-ds-accent-teal-bolder)"
      at={300}
    >
      <Draw path="M2 6 H16 V54 H2 Z M44 6 H58 V54 H44 Z" at={600} />
      <Draw
        path="M22 30 H38 M22 30 L27 25 M22 30 L27 35 M38 30 L33 25 M38 30 L33 35"
        at={1000}
      />
    </Tile>
    <Tile
      x={46}
      y={150}
      size={120}
      fill="var(--background-color-ds-accent-blue-bolder)"
      at={450}
    >
      <Draw path="M30 4 A 26 26 0 1 0 30 56 A 26 26 0 1 0 30 4 Z" at={750} />
      <Draw
        path="M30 4 V56 M30 14 H44 M30 24 H52 M30 34 H52 M30 44 H44"
        at={1100}
      />
    </Tile>
    <Sparkle x={176} y={114} at={1200} />
    <Sparkle x={342} y={128} at={1350} />
    <Sparkle x={22} y={190} at={1500} />
  </Canvas>
)
