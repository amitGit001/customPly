import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import CraftGallery from './components/CraftGallery.jsx'
import Services from './components/Services.jsx'
import Gallery from './components/Gallery.jsx'
import Stats from './components/Stats.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import AdminLeads from './components/AdminLeads.jsx'

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <CraftGallery />
      <Services />
      <Gallery />
      <Stats />
      <Contact />
    </>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin" element={<AdminLeads />} />
      </Routes>
      <Footer />
    </>
  )
}
