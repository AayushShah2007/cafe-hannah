import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Bestsellers from './components/Bestsellers.jsx'
import Menu from './components/Menu.jsx'
import Gallery from './components/Gallery.jsx'
import WhyVisit from './components/WhyVisit.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import BackToTop from './components/BackToTop.jsx'
import useScrollReveal from './hooks/useScrollReveal.js'
import './App.css'

export default function App() {
  useScrollReveal()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Bestsellers />
        <Menu />
        <Gallery />
        <WhyVisit />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
