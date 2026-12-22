export default function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section style={styles.hero}>
      <img
        src="/images/project-living-room-1.jpeg"
        alt=""
        aria-hidden="true"
        style={styles.bgPhoto}
      />

      <div className="container" style={styles.inner}>
        <div style={styles.card}>
          <p className="eyebrow">40+ YEARS OF WOODWORKING CRAFTSMANSHIP</p>
          <p style={styles.locationBadge}>📍 Currently serving Patna, Bihar</p>
          <h1 style={styles.heading}>
            Custom<span style={{ color: 'var(--brass-light)' }}>Ply</span>
          </h1>
          <p style={styles.tagline}>Custom Wooden Furniture, Crafted Around Your Home</p>
          <p style={styles.sub}>
            From your kitchen to your home office, we design and build furniture that's shaped
            around your space — not the other way around. Every piece is made to fit, made to
            last, and made to feel like it was always meant to be there.
          </p>
          <button className="btn btn-primary" style={styles.cta} onClick={scrollToContact}>
            Get a Free Consultation
          </button>
        </div>
      </div>
    </section>
  )
}

const styles = {
  hero: {
    background: 'var(--walnut-deep)',
    padding: '120px 0 110px',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  bgPhoto: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    opacity: 0.92,
    pointerEvents: 'none',
  },
  inner: {
    position: 'relative',
    zIndex: 1,
    maxWidth: '760px',
  },
  card: {
    background: 'rgba(36, 24, 18, 0.48)',
    backdropFilter: 'blur(6px)',
    WebkitBackdropFilter: 'blur(6px)',
    borderRadius: '16px',
    padding: '48px 44px',
    boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
    border: '1px solid rgba(217, 184, 115, 0.15)',
  },
  heading: {
    fontSize: 'clamp(2.8rem, 7vw, 4.5rem)',
    color: '#FBF4E8',
    marginBottom: '14px',
  },
  locationBadge: {
    display: 'inline-block',
    fontSize: '0.88rem',
    color: '#D9CBB8',
    background: 'rgba(217, 184, 115, 0.12)',
    border: '1px solid rgba(217, 184, 115, 0.3)',
    borderRadius: '100px',
    padding: '5px 16px',
    marginBottom: '18px',
  },
  tagline: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 'clamp(1.2rem, 3vw, 1.6rem)',
    color: 'var(--brass-light)',
    fontWeight: 500,
    marginBottom: '26px',
  },
  sub: {
    color: '#D9CBB8',
    fontSize: '1.05rem',
    maxWidth: '580px',
    margin: '0 auto 40px',
  },
  cta: {
    fontSize: '1.02rem',
    padding: '16px 36px',
  },
}
