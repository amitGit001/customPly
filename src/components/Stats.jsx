const stats = [
  { value: '40+', label: 'Years of experience' },
  { value: '100%', label: 'Custom-designed pieces' },
  { value: '1-on-1', label: 'Design consultation' },
  { value: 'Solid', label: 'Wood, built to last' },
]

export default function Stats() {
  return (
    <section className="section" style={{ paddingTop: '64px', paddingBottom: '64px' }}>
      <div className="container grid-stats">
        {stats.map(({ value, label }) => (
          <div key={label} style={styles.item}>
            <div style={styles.value}>{value}</div>
            <div style={styles.label}>{label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

const styles = {
  item: {
    textAlign: 'center',
  },
  value: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '2.1rem',
    color: 'var(--walnut-deep)',
  },
  label: {
    color: 'var(--text-dim)',
    fontSize: '0.92rem',
    marginTop: '6px',
  },
}
