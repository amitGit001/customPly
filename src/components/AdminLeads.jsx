import { useEffect, useState } from 'react'

const API_URL = 'http://localhost:8080/api/inquiries'

export default function AdminLeads() {
  const [leads, setLeads] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load leads')
        return res.json()
      })
      .then((data) => setLeads(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow">ADMIN VIEW</p>
        <h2 style={{ marginBottom: '8px' }}>Customer Inquiries</h2>
        <p style={{ color: 'var(--text-dim)', marginBottom: '32px' }}>
          Everyone who's submitted the contact form, most recent first. This page has no login —
          see the README for notes on securing it before real-world use.
        </p>

        {loading && <p>Loading…</p>}
        {error && <p style={{ color: '#B3261E' }}>{error}</p>}

        {!loading && !error && leads.length === 0 && <p>No inquiries submitted yet.</p>}

        {!loading && !error && leads.length > 0 && (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Phone</th>
                <th style={styles.th}>Submitted At</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id}>
                  <td style={styles.td}>{lead.name}</td>
                  <td style={styles.td}>{lead.phone}</td>
                  <td style={styles.td}>{new Date(lead.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  )
}

const styles = {
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    overflow: 'hidden',
  },
  th: {
    textAlign: 'left',
    padding: '14px 18px',
    background: 'var(--bg-alt)',
    borderBottom: '1px solid var(--border)',
    fontSize: '0.88rem',
  },
  td: {
    padding: '14px 18px',
    borderBottom: '1px solid var(--border)',
    fontSize: '0.95rem',
  },
}
