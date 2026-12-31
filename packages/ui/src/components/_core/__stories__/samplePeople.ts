import Anthony from '@clera/assets/photos/people/anthony-white.jpg'
import Christina from '@clera/assets/photos/people/christina-wocin.jpg'
import Daniela from '@clera/assets/photos/people/daniela-moore.jpg'
import James from '@clera/assets/photos/people/james-carter.jpg'
import Sarah from '@clera/assets/photos/people/sarah-corneli.jpg'
import Collaboration from '@clera/assets/photos/team/collaboration.jpg'
import TeamSharing from '@clera/assets/photos/team/team-sharing.jpg'
import CatchUp from '@clera/assets/photos/team/catch-up-outside.jpg'

const imageUrl = (image: unknown) =>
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
