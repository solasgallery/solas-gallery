'use client'

import { useState } from 'react'
import { SITE } from '@/lib/site'

export type WarmLeadQuestion = { key: string; label: string }

/**
 * The one form on a warm-lead page (/portrait-info, /art-info). Posts to the existing
 * /api/inquiry route: Brevo contact on list 51 + notification email to Cherie. The server
 * owns the question labels and the list; this sends only the answers and the page's tag.
 */
export default function WarmLeadForm({
  source,
  questions,
  submitLabel,
}: {
  source: string
  questions: WarmLeadQuestion[]
  submitLabel: string
}) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')

    const form = e.currentTarget
    const field = (name: string) =>
      (form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | null)?.value || ''

    const data = {
      name: field('firstName'),
      phone: field('mobile'),
      email: field('email'),
      details: Object.fromEntries(questions.map((q) => [q.key, field(q.key)])),
      message: field('message'),
      source,
      hp: field('hp'),
    }

    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        setStatus('sent')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="sg-form sg-form--thanks sg-lead-thanks" role="status">
        <p>Thank you — we&apos;ll be in touch within one business day.</p>
      </div>
    )
  }

  return (
    <form method="post" className="sg-form sg-lead-form" onSubmit={handleSubmit}>
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
        <label>Leave this field empty<input type="text" name="hp" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="sg-form-grid">
        <label>
          First name
          <input type="text" name="firstName" required maxLength={100} autoComplete="given-name" />
        </label>
        <label>
          Mobile
          <input type="tel" name="mobile" required maxLength={40} autoComplete="tel" inputMode="tel" />
        </label>
        <label>
          Email
          <input type="email" name="email" required maxLength={254} autoComplete="email" />
        </label>
        {questions.map((q) => (
          <label key={q.key}>
            {q.label}
            <input type="text" name={q.key} maxLength={500} />
          </label>
        ))}
        <label>
          Anything you&apos;d like us to know?
          <textarea name="message" rows={4} maxLength={6000} />
        </label>
      </div>
      <button type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : submitLabel}
      </button>
      <p className="sg-lead-fine">We&apos;ll text and email you about your inquiry. Reply STOP to any text to opt out.</p>
      {status === 'error' ? (
        <p className="sg-form-error" role="alert">
          Something went wrong. Please call us at {SITE.phoneDisplay} or try again shortly.
        </p>
      ) : null}
    </form>
  )
}
