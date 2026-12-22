const steps = [
  {
    title: 'Solid Wood, Handpicked',
    desc: 'Every plank is chosen for its grain, strength, and character — no particle board, ever.',
    Art: WoodGrainArt,
  },
  {
    title: 'Measured For Your Space',
    desc: "We measure your room ourselves, down to the centimeter, before a single cut is made.",
    Art: MeasureArt,
  },
  {
    title: 'Finished By Hand',
    desc: 'Sanded, joined, and sealed by our own carpenters — not a factory assembly line.',
    Art: FinishArt,
  },
]

export default function CraftGallery() {
  return (
    <section className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <p className="eyebrow" style={{ justifyContent: 'center', display: 'flex' }}>OUR CRAFT</p>
          <h2 style={styles.heading}>From raw timber to your home</h2>
          <p style={styles.sub}>Three steps, every single time — nothing skipped, nothing rushed.</p>
        </div>

        <div className="grid-services">
          {steps.map(({ title, desc, Art }) => (
            <div key={title} style={styles.card}>
              <div style={styles.artWrap}>
                <Art />
              </div>
              <h3 style={styles.cardTitle}>{title}</h3>
              <p style={styles.cardDesc}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function WoodGrainArt() {
  return (
    <svg viewBox="0 0 220 160" width="100%" height="100%">
      <rect x="10" y="20" width="200" height="120" rx="6" fill="#C89A5E" />
      <rect x="10" y="20" width="200" height="120" rx="6" fill="none" stroke="#3B2A1E" strokeWidth="2" />
      <path d="M20 45 Q70 35 120 45 T210 42" stroke="#8C5A2E" strokeWidth="3" fill="none" opacity="0.6" />
      <path d="M20 68 Q80 58 130 70 T210 66" stroke="#8C5A2E" strokeWidth="3" fill="none" opacity="0.5" />
      <path d="M20 92 Q60 84 110 94 T210 90" stroke="#8C5A2E" strokeWidth="3" fill="none" opacity="0.6" />
      <path d="M20 116 Q90 106 140 118 T210 114" stroke="#8C5A2E" strokeWidth="3" fill="none" opacity="0.45" />
      <ellipse cx="150" cy="80" rx="10" ry="14" fill="#6B4423" opacity="0.5" />
      <ellipse cx="150" cy="80" rx="4" ry="6" fill="#4A2E1F" opacity="0.6" />
    </svg>
  )
}

function MeasureArt() {
  return (
    <svg viewBox="0 0 220 160" width="100%" height="100%">
      <rect x="40" y="30" width="140" height="100" rx="4" fill="#EFE1C7" stroke="#B2893F" strokeWidth="2" />
      <line x1="40" y1="60" x2="180" y2="60" stroke="#D9CBB8" strokeWidth="1" />
      <line x1="40" y1="90" x2="180" y2="90" stroke="#D9CBB8" strokeWidth="1" />
      <path
        d="M20 20 L 150 140"
        stroke="#B2893F"
        strokeWidth="14"
        strokeLinecap="round"
      />
      {[...Array(9)].map((_, i) => {
        const t = i / 8
        const x = 20 + t * 130
        const y = 20 + t * 120
        return (
          <line
            key={i}
            x1={x - 5}
            y1={y + 5}
            x2={x + 5}
            y2={y - 5}
            stroke="#3B2A1E"
            strokeWidth="1.5"
          />
        )
      })}
      <circle cx="20" cy="20" r="9" fill="#3B2A1E" />
    </svg>
  )
}

function FinishArt() {
  return (
    <svg viewBox="0 0 220 160" width="100%" height="100%">
      <rect x="35" y="15" width="150" height="130" rx="6" fill="#4A2E1F" />
      <rect x="35" y="15" width="150" height="130" rx="6" fill="none" stroke="#2A1A10" strokeWidth="2" />
      <rect x="48" y="28" width="55" height="104" rx="3" fill="#6B4423" />
      <rect x="117" y="28" width="55" height="104" rx="3" fill="#6B4423" />
      <path d="M50 30 L60 130" stroke="#8C5A2E" strokeWidth="2" opacity="0.5" />
      <path d="M90 30 L80 130" stroke="#8C5A2E" strokeWidth="2" opacity="0.5" />
      <path d="M120 30 L130 130" stroke="#8C5A2E" strokeWidth="2" opacity="0.5" />
      <path d="M160 30 L150 130" stroke="#8C5A2E" strokeWidth="2" opacity="0.5" />
      <circle cx="98" cy="80" r="5" fill="#D9B873" />
      <circle cx="122" cy="80" r="5" fill="#D9B873" />
      <rect x="45" y="20" width="130" height="18" fill="#FFFFFF" opacity="0.08" />
    </svg>
  )
}

const styles = {
  heading: {
    fontSize: 'clamp(1.8rem, 3.6vw, 2.3rem)',
    marginBottom: '12px',
  },
  sub: {
    color: 'var(--text-dim)',
  },
  card: {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: '12px',
    padding: '26px 26px 30px',
    textAlign: 'center',
  },
  artWrap: {
    maxWidth: '200px',
    margin: '0 auto 20px',
  },
  cardTitle: {
    fontSize: '1.1rem',
    marginBottom: '8px',
  },
  cardDesc: {
    color: 'var(--text-dim)',
    fontSize: '0.94rem',
    margin: 0,
  },
}
