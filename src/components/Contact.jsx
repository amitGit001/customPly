import { useState } from 'react'
import { Phone, CheckCircle2 } from 'lucide-react'

const PHONE_NUMBER = '8873254890'
const API_URL = 'http://localhost:8080/api/inquiries'

export default function Contact() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone }),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || 'Something went wrong. Please try again.')
      }

      setStatus('success')
      setName('')
      setPhone('')
    } catch (err) {
      setStatus('error')
      setErrorMsg(err.message || 'Could not submit. Please check your connection and try again.')
    }
  }

  return (
    <section id="contact" className="section section-alt">
      <div className="container grid-contact">
        <div>
          <p className="eyebrow">LET'S TALK</p>
          <h2 style={styles.heading}>Tell us about your space</h2>
          <p style={styles.sub}>
            Leave your name and number and we'll call you back to understand what you're looking
            for — no pressure, just a conversation about what's possible for your home.
          </p>
          <p style={styles.serviceNote}>
            📍 We're currently serving customers in Patna, Bihar only.
          </p>

          <a href={`tel:+91${PHONE_NUMBER}`} style={styles.callCard}>
            <div style={styles.callIconWrap}>
              <Phone size={20} color="var(--bg)" />
            </div>
            <div>
              <div style={styles.callLabel}>Prefer to call directly?</div>
              <div style={styles.callNumber}>+91 {PHONE_NUMBER}</div>
            </div>
          </a>
        </div>

        <div style={styles.formCard}>
          {status === 'success' ? (
            <div style={styles.successBox}>
              <CheckCircle2 size={40} color="var(--walnut-deep)" />
              <h3 style={{ marginTop: '14px' }}>Thank you!</h3>
              <p style={{ color: 'var(--text-dim)', marginTop: '6px' }}>
                We've received your details and will call you back shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <label style={styles.label}>
                Your Name
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Amit Kumar"
                  style={styles.input}
                />
              </label>

              <label style={styles.label}>
                Phone Number
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 9876543210"
                  style={styles.input}
                />
              </label>

              {status === 'error' && <p style={styles.errorText}>{errorMsg}</p>}

              <button type="submit" className="btn btn-primary" style={styles.submitBtn} disabled={status === 'loading'}>
                {status === 'loading' ? 'Submitting…' : 'Request a Callback'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

const styles = {
  heading: {
    fontSize: 'clamp(1.8rem, 3.6vw, 2.3rem)',
    marginBottom: '14px',
  },
  sub: {
    color: 'var(--text-dim)',
    marginBottom: '28px',
  },
  serviceNote: {
    fontSize: '0.88rem',
    color: 'var(--brass)',
    fontWeight: 600,
    marginBottom: '20px',
  },
  callCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: '10px',
    padding: '18px 22px',
    width: 'fit-content',
  },
  callIconWrap: {
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    background: 'var(--walnut-deep)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  callLabel: {
    fontSize: '0.85rem',
    color: 'var(--text-dim)',
  },
  callNumber: {
    fontWeight: 700,
    fontSize: '1.1rem',
    color: 'var(--walnut-deep)',
  },
  formCard: {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: '12px',
    padding: '36px',
  },
  label: {
    display: 'block',
    fontWeight: 600,
    fontSize: '0.92rem',
    marginBottom: '18px',
    color: 'var(--text)',
  },
  input: {
    display: 'block',
    width: '100%',
    marginTop: '8px',
    padding: '12px 14px',
    borderRadius: '6px',
    border: '1px solid var(--border)',
    fontSize: '1rem',
    fontFamily: 'inherit',
    background: 'var(--bg)',
  },
  submitBtn: {
    width: '100%',
    justifyContent: 'center',
    fontSize: '1rem',
    marginTop: '6px',
  },
  errorText: {
    color: '#B3261E',
    fontSize: '0.88rem',
    marginBottom: '14px',
  },
  successBox: {
    textAlign: 'center',
    padding: '20px 0',
  },
}
