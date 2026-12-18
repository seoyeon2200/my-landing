import { useState } from 'react'
import { content } from '../content.js'

const STORAGE_KEY = 'waitlistEmails'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readEmails() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return []

    const parsed = JSON.parse(stored)
    return Array.isArray(parsed)
      ? parsed.filter((email) => typeof email === 'string')
      : []
  } catch {
    return []
  }
}

function Waitlist() {
  const [emails, setEmails] = useState(readEmails)
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setMessage(content.waitlist.error)
      return
    }

    if (emails.includes(normalizedEmail)) {
      setMessage(content.waitlist.done)
      return
    }

    const nextEmails = [...emails, normalizedEmail]

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEmails))
      setEmails(nextEmails)
      setEmail('')
      setMessage(content.waitlist.done)
    } catch {
      setMessage(content.waitlist.storageError)
    }
  }

  return (
    <div className="waitlist-content">
      <div className="section-heading">
        <h2>{content.waitlist.title}</h2>
        <p>{content.waitlist.description}</p>
      </div>
      <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="waitlist-email">{content.waitlist.label}</label>
        <div className="waitlist-controls">
          <input
            id="waitlist-email"
            type="text"
            inputMode="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={content.waitlist.placeholder}
          />
          <button type="submit">{content.waitlist.button}</button>
        </div>
        <p className="waitlist-message" aria-live="polite">
          {message}
        </p>
      </form>
      <p className="waitlist-count">
        {content.waitlist.count.replace('{count}', String(emails.length))}
      </p>
    </div>
  )
}

export default Waitlist
