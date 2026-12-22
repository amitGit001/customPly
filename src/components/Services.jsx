import { ChefHat, Sofa, BedDouble, Briefcase, Sparkles } from 'lucide-react'

const services = [
  {
    icon: ChefHat,
    title: 'Kitchen',
    desc: 'Custom cabinetry, pantry units, and storage built around how you actually cook.',
  },
  {
    icon: Sofa,
    title: 'Living Room / Hall',
    desc: 'TV units, bookshelves, and seating crafted to fit your layout and style.',
  },
  {
    icon: BedDouble,
    title: 'Bedroom',
    desc: 'Wardrobes, bed frames, and side units designed for the space you actually have.',
  },
  {
    icon: Briefcase,
    title: 'Home Office',
    desc: 'Desks and storage shaped around awkward corners, alcoves, and odd room shapes.',
  },
  {
    icon: Sparkles,
    title: 'Anywhere Else',
    desc: "Entryway, balcony, study nook — if it's a space in your home, we can custom-build for it.",
  },
]

export default function Services() {
  return (
    <section id="services" className="section section-alt">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <p className="eyebrow" style={{ justifyContent: 'center', display: 'flex' }}>WHAT WE BUILD</p>
          <h2 style={styles.heading}>Custom furniture for every room</h2>
          <p style={styles.sub}>
            No two homes are the same — so no two pieces we build are either. (Currently serving
            homes in Patna, Bihar.)
          </p>
        </div>

        <div className="grid-services">
          {services.map(({ icon: Icon, title, desc }) => (
            <div key={title} style={styles.card}>
              <div style={styles.iconWrap}>
                <Icon size={26} color="var(--walnut-deep)" />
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

const styles = {
  heading: {
    fontSize: 'clamp(1.8rem, 3.6vw, 2.3rem)',
    marginBottom: '12px',
  },
  sub: {
    color: 'var(--text-dim)',
    maxWidth: '480px',
    margin: '0 auto',
  },
  card: {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: '10px',
    padding: '32px 26px',
  },
  iconWrap: {
    width: '52px',
    height: '52px',
    borderRadius: '10px',
    background: 'var(--bg-alt)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '18px',
  },
  cardTitle: {
    fontSize: '1.15rem',
    marginBottom: '8px',
  },
  cardDesc: {
    color: 'var(--text-dim)',
    fontSize: '0.96rem',
    margin: 0,
  },
}
