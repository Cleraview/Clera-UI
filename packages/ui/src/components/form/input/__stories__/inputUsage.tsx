import { FiMail } from 'react-icons/fi'
import { Input, MaskedInput } from '@/components/form/input'
import { Button } from '@/components/button'

export function SignUpScene() {
  return (
    <div className="mx-auto flex max-w-sm flex-col gap-space-md rounded-md border border-ds-default p-space-lg">
      <span className="text-ds-heading-sm font-semibold text-ds-default">
        Create your account
      </span>
      <Input label="Full name" defaultValue="Daniela Moore" fullWidth />
      <Input
        label="Work email"
        defaultValue="daniela@acme"
        icon={<FiMail />}
        hasError
        fullWidth
      />
      <span className="-mt-space-sm text-ds-body-sm text-ds-destructive">
        Enter an email like name@company.com
      </span>
      <Button fullWidth>Create account</Button>
    </div>
  )
}

export function VisibleLabelPreview() {
  return <Input label="Work email" fullWidth />
}

export function PlaceholderOnlyPreview() {
  return (
    <input
      placeholder="Work email"
      className="w-full rounded-md border border-ds-input px-space-sm py-2 text-ds-body-md text-ds-default"
    />
  )
}

export function FieldErrorPreview() {
  return (
    <div className="flex w-full flex-col gap-space-xs">
      <Input
        label="Work email"
        defaultValue="daniela@acme"
        hasError
        fullWidth
      />
      <span className="text-ds-body-sm text-ds-destructive">
        Enter an email like name@company.com
      </span>
    </div>
  )
}

export function GenericErrorPreview() {
  return (
    <div className="flex w-full flex-col gap-space-xs">
      <span className="text-ds-body-sm text-ds-destructive">
        The form has errors.
      </span>
      <Input label="Work email" defaultValue="daniela@acme" fullWidth />
    </div>
  )
}

export function PaymentScene() {
  return (
    <div className="mx-auto flex max-w-sm flex-col gap-space-md rounded-md border border-ds-default p-space-lg">
      <span className="text-ds-heading-sm font-semibold text-ds-default">
        Payment
      </span>
      <MaskedInput
        label="Card number"
        maskPreset="card16"
        rawValue="4242424242424242"
        fullWidth
      />
      <div className="grid grid-cols-2 gap-space-sm">
        <MaskedInput
          label="Expiry"
          maskPreset="expiryMMYY"
          rawValue="0829"
          fullWidth
        />
        <MaskedInput label="CVC" maskPreset="cvc3" rawValue="123" fullWidth />
      </div>
    </div>
  )
}

export function FixedFormatPreview() {
  return (
    <MaskedInput
      label="Phone"
      maskPreset="phoneUS"
      rawValue="4155550132"
      fullWidth
    />
  )
}

export function FreeTextMaskPreview() {
  return (
    <MaskedInput
      label="Street address"
      mask="9999 aaaaaaaa"
      rawValue="12"
      fullWidth
    />
  )
}
