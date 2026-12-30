import { Button } from '@clera/ui'

export default function TailwindPage() {
  return (
    <div>
      <h1>Tailwind</h1>
      <p
        data-testid="responsive"
        className="bg-ds-accent-lime-subtlest p-2 text-ds-body-md md:p-4"
      >
        Styled by the app
      </p>
      <Button className="px-7">Save</Button>
    </div>
  )
}
