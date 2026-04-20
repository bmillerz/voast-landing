import { useState } from 'react'
import { supabase } from '../lib/supabase'

type Props = {
  source: 'hero' | 'footer'
}

export function WaitlistForm({ source }: Props) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done'>('idle')
  const [website, setWebsite] = useState('') // honeypot

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (website) return // bot filled the honeypot — silently drop
    setStatus('submitting')
    const { error } = await supabase.from('waitlist').insert({
      email: email.trim().toLowerCase(),
      source,
      user_agent: navigator.userAgent,
    })
    // Unique-violation (23505) is expected — we show success either way so we
    // don't leak waitlist membership. Log anything else so real failures don't
    // silently eat signups.
    if (error && error.code !== '23505') {
      console.error('waitlist insert failed', error)
    }
    setStatus('done')
  }

  if (status === 'done') {
    return (
      <p className="text-accent-light font-medium" role="status">
        You're on the list.
      </p>
    )
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-stretch w-full max-w-md">
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />
      <input
        type="email"
        required
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-1 rounded-lg bg-white/10 text-white placeholder-white/50 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-light"
      />
      <button
        type="submit"
        disabled={status === 'submitting'}
        className="rounded-lg bg-accent hover:bg-accent-light text-white font-medium px-5 py-3 transition disabled:opacity-60"
      >
        {status === 'submitting' ? 'Joining…' : 'Join waitlist'}
      </button>
    </form>
  )
}
