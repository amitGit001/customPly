import { Phone } from 'lucide-react'
import { Link } from 'react-router-dom'

const PHONE_NUMBER = '8873254890'

export default function Header() {
  const scrollToSection = (e, id) => {
    if (window.location.pathname !== '/') return
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header style={styles.header}>
      <div className="container" style={styles.inner}>
        <Link to="/" style={styles.logo}>
          Custom<span style={{ color: 'var(--brass)' }}>Ply</span>
        </Link>

        <nav style={styles.nav}>
          <a href="#about" onClick={(e) => scrollToSection(e, 'about')}>About</a>
          <a href="#services" onClick={(e) => scrollToSection(e, 'services')}>Services</a>
          <a href="#gallery" onClick={(e) => scrollToSection(e, 'gallery')}>Gallery</a>
          <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')}>Contact</a>
        </nav>

        <a href={`tel:+91${PHONE_NUMBER}`} className="btn btn-primary" style={styles.callBtn}>
          <Phone size={16} />
          +91 {PHONE_NUMBER}
        </a>
      </div>
    </header>
  )
}

const styles = {
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 50,
    background: 'var(--surface)',
    borderBottom: '1px solid var(--border)',
  },
  inner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '76px',
  },
  logo: {
    fontFamily: "'Playfair Display', serif",
    fontWeight: 700,
    fontSize: '1.5rem',
    color: 'var(--walnut-deep)',
  },
  nav: {
    display: 'flex',
    gap: '32px',
    fontWeight: 500,
    color: 'var(--text-dim)',
  },
  callBtn: {
    padding: '10px 20px',
    fontSize: '0.9rem',
  },
}
