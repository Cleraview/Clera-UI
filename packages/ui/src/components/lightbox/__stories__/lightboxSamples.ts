import TeamImage from '@clera/assets/photos/team/team-sharing.jpg'
import Collaboration from '@clera/assets/photos/team/collaboration.jpg'
import CatchUp from '@clera/assets/photos/team/catch-up-outside.jpg'
import Regrouping from '@clera/assets/photos/team/regrouping.jpg'
import Dedicated from '@clera/assets/photos/team/dedicated.jpg'
import Agile from '@clera/assets/photos/team/agile-methodology.jpg'
import type { LightboxImage } from '..'

const urlOf = (image: unknown) =>
  typeof image === 'string' ? image : (image as { src: string }).src

export const lightboxImages: LightboxImage[] = [
  {
    src: urlOf(TeamImage),
    alt: 'Team sharing ideas around a table',
    caption: 'Kickoff on Monday morning',
  },
  {
    src: urlOf(Collaboration),
    alt: 'Two people working at one desk',
    caption: 'Pairing on the new onboarding flow',
  },
  { src: urlOf(CatchUp), alt: 'Colleagues catching up outside' },
  {
    src: urlOf(Regrouping),
    alt: 'Team regrouping after lunch',
    caption: 'Afternoon planning',
  },
  { src: urlOf(Dedicated), alt: 'Someone focused on their laptop' },
  { src: urlOf(Agile), alt: 'Sticky notes on a wall' },
]
