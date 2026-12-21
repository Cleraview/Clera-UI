import { act, render, screen } from '@testing-library/react'
import { FormProvider, useForm } from 'react-hook-form'
import { FormItem } from '@/components/form/FormItem'
import { Input } from '@/components/form/input'

const Field = ({ error }: { error?: string }) => {
  const methods = useForm<{ email: string }>()
  return (
    <FormProvider {...methods}>
      <FormItem<{ email: string }> name="email">
        <Input label="Email" />
      </FormItem>
      <button
        type="button"
        onClick={() =>
          error && methods.setError('email', { type: 'manual', message: error })
        }
      >
        Validate
      </button>
    </FormProvider>
  )
}

describe('components/form/FormItem', () => {
  it('links the error message to the field', () => {
    render(<Field error="Enter a valid email" />)
    const input = screen.getByRole('textbox', { name: 'Email' })
    expect(input).not.toHaveAttribute('aria-describedby')
    act(() => screen.getByRole('button', { name: 'Validate' }).click())
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('Enter a valid email')
  })
})
