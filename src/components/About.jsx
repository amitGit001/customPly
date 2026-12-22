export default function About() {
  return (
    <section id="about" className="section">
      <div className="container grid-2col">
        <div>
          <p className="eyebrow">WHO WE ARE</p>
          <h2 style={styles.heading}>Furniture built around the way you actually live</h2>
          <p style={styles.text}>
            For over four decades, we've been designing and building custom wooden furniture for
            homes that needed something off-the-shelf stores couldn't offer. Every kitchen, every
            hall, every room has its own shape, light, and purpose — and we build furniture that
            respects that, instead of forcing a standard size into an unusual space.
          </p>
          <p style={styles.text}>
            Whether it's a kitchen that needs smarter storage, a home office that has to fit an
            odd corner, or a living room piece that should feel like it was always part of the
            house — our carpenters design it with you, and build it by hand.
          </p>
        </div>

        <div style={styles.card}>
          <div style={styles.statBig}>40+</div>
          <div style={styles.statLabel}>Years of hands-on woodworking experience</div>
        </div>
      </div>
    </section>
  )
}

const styles = {
  heading: {
    fontSize: 'clamp(1.8rem, 3.6vw, 2.4rem)',
    marginBottom: '20px',
    lineHeight: 1.25,
  },
  text: {
    color: 'var(--text-dim)',
    marginBottom: '16px',
    fontSize: '1.02rem',
  },
  card: {
    background: 'var(--walnut-deep)',
    borderRadius: '10px',
    padding: '48px 36px',
    textAlign: 'center',
  },
  statBig: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '4rem',
    color: 'var(--brass-light)',
    lineHeight: 1,
  },
  statLabel: {
    color: '#D9CBB8',
    marginTop: '12px',
    fontSize: '1rem',
  },
}
