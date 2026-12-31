import Image from 'next/image'
import { AspectRatio } from '@clera/ui'
import mountains from './mountains.jpg'

export default function ImagesPage() {
  return (
    <>
      <h1>Images</h1>
      <div style={{ width: 400 }}>
        <AspectRatio data-testid="fill" ratio="square">
          <Image src={mountains} alt="Fill" fill sizes="400px" />
        </AspectRatio>
        <AspectRatio data-testid="sized" ratio="square">
          <Image src={mountains} alt="Sized" />
        </AspectRatio>
        <AspectRatio data-testid="contain" ratio="square" fit="contain">
          <Image src={mountains} alt="Contain" fill sizes="400px" />
        </AspectRatio>
        <AspectRatio data-testid="custom" ratio="wide">
          <Image
            src={mountains}
            alt="Custom"
            fill
            sizes="400px"
            style={{ objectFit: 'contain', objectPosition: 'top' }}
          />
        </AspectRatio>
        <AspectRatio data-testid="circle" shape="circle" ratio="wide">
          <Image
            src={mountains}
            alt="Circle"
            fill
            sizes="400px"
            placeholder="blur"
          />
        </AspectRatio>
      </div>
    </>
  )
}
