import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { WaitlistForm } from './WaitlistForm'

// Mock the Supabase client so tests never touch the network.
vi.mock('../lib/supabase', () => ({
  supabase: {
    from: vi.fn(() => ({
      insert: vi.fn(async () => ({ error: null })),
    })),
  },
}))

describe('WaitlistForm', () => {
  it('renders an email input and submit button', () => {
    render(<WaitlistForm source="hero" />)
    expect(screen.getByPlaceholderText(/you@example/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /join/i })).toBeInTheDocument()
  })

  it('submits the email and source to the waitlist table', async () => {
    const insertSpy = vi.fn(async () => ({ error: null }))
    const { supabase } = await import('../lib/supabase')
    // @ts-expect-error override mock per-test
    supabase.from = vi.fn(() => ({ insert: insertSpy }))

    const user = (await import('@testing-library/user-event')).default.setup()
    render(<WaitlistForm source="footer" />)

    await user.type(screen.getByPlaceholderText(/you@example/i), 'ada@example.com')
    await user.click(screen.getByRole('button', { name: /join/i }))

    expect(insertSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        email: 'ada@example.com',
        source: 'footer',
      }),
    )
    expect(await screen.findByRole('status')).toHaveTextContent(/on the list/i)
  })

  it('silently drops submissions that fill the honeypot field', async () => {
    const insertSpy = vi.fn(async () => ({ error: null }))
    const { supabase } = await import('../lib/supabase')
    // @ts-expect-error override mock per-test
    supabase.from = vi.fn(() => ({ insert: insertSpy }))

    const user = (await import('@testing-library/user-event')).default.setup()
    const { container } = render(<WaitlistForm source="hero" />)

    const honeypot = container.querySelector('input[name="website"]') as HTMLInputElement
    // Bots fill every field — simulate that.
    await user.type(honeypot, 'http://spam.example.com')
    await user.type(screen.getByPlaceholderText(/you@example/i), 'bot@example.com')
    await user.click(screen.getByRole('button', { name: /join/i }))

    expect(insertSpy).not.toHaveBeenCalled()
  })
})
