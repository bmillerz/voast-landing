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
})
