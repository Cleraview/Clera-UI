import Anthony from '@/assets/images/leaders/anthony-white.jpg'
import Christina from '@/assets/images/leaders/christina-wocin.jpg'
import Daniela from '@/assets/images/leaders/daniela-moore.jpg'
import James from '@/assets/images/leaders/james-carter.jpg'
import Sarah from '@/assets/images/leaders/sarah-corneli.jpg'
import Collaboration from '@/assets/images/collaboration.jpg'
import TeamSharing from '@/assets/images/team-sharing.jpg'
import CatchUp from '@/assets/images/catch-up-outside.jpg'

export const imageUrl = (image: unknown) =>
  typeof image === 'string' ? image : (image as { src: string }).src

export const people = {
  daniela: { name: 'Daniela Moore', src: imageUrl(Daniela) },
  james: { name: 'James Carter', src: imageUrl(James) },
  sarah: { name: 'Sarah Corneli', src: imageUrl(Sarah) },
  anthony: { name: 'Anthony White', src: imageUrl(Anthony) },
  christina: { name: 'Christina Wocin', src: imageUrl(Christina) },
}

export const photos = {
  collaboration: imageUrl(Collaboration),
  teamSharing: imageUrl(TeamSharing),
  catchUp: imageUrl(CatchUp),
}
