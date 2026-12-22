const photos = [
  {
    src: '/images/project-living-room-1.jpeg',
    caption: 'Custom living room unit with integrated kitchen cabinetry',
  },
  {
    src: '/images/project-kitchen-unit.jpeg',
    caption: 'Built-in overhead storage with crockery display',
  },
  {
    src: '/images/project-living-room-2.jpeg',
    caption: 'Textured wall paneling with ambient lighting',
  },
]

export default function Gallery() {
  return (
    <section id="gallery" className="section section-alt">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <p className="eyebrow" style={{ justifyContent: 'center', display: 'flex' }}>SEE FOR YOURSELF</p>
          <h2 style={styles.heading}>A glimpse of our work</h2>
          <p style={styles.sub}>Real homes, real pieces — built by us, start to finish.</p>
        </div>

        <div className="grid-services">
          {photos.map(({ src, caption }) => (
            <figure key={src} style={styles.card}>
              <div className="gallery-img-wrap" style={styles.imgWrap}>
                <img src={src} alt={caption} style={styles.img} />
              </div>
              <figcaption style={styles.caption}>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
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
    margin: 0,
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: '12px',
    overflow: 'hidden',
  },
  imgWrap: {
    width: '100%',
    aspectRatio: '4 / 3',
    overflow: 'hidden',
  },
  img: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    transition: 'transform 0.35s ease',
  },
  caption: {
    padding: '14px 18px',
    fontSize: '0.92rem',
    color: 'var(--text-dim)',
  },
}
