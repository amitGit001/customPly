export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div className="container" style={styles.inner}>
        <div style={styles.logo}>
          Custom<span style={{ color: 'var(--brass-light)' }}>Ply</span>
        </div>
        <p style={styles.text}>Custom wooden furniture, crafted around your home.</p>
        <p style={styles.text}>+91 8873254890</p>
        <p style={styles.copyright}>© {new Date().getFullYear()} CustomPly. All rights reserved.</p>
      </div>
    </footer>
  )
}

const styles = {
  footer: {
    background: 'var(--walnut-deep)',
    color: '#C9BCA8',
    padding: '48px 0 32px',
    textAlign: 'center',
  },
  logo: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.4rem',
    fontWeight: 700,
    color: '#FBF4E8',
    marginBottom: '10px',
  },
  text: {
    margin: '4px 0',
    fontSize: '0.92rem',
  },
  copyright: {
    marginTop: '20px',
    fontSize: '0.8rem',
    color: '#8C7C68',
  },
}
