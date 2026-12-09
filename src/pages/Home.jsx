import { useLayoutEffect } from 'react'
import Navbar from '../components/Navbar'
import About from '../components/About'
import Hero from '../components/Hero'
import Skills from '../components/Skills'
import Projects from '../components/projects'
import Achievements from '../components/Achievements'
import Services from '../components/Services'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

function Home() {
  useLayoutEffect(() => {
    // A direct hash link can arrive before React renders its target.
    const anchor = document.getElementById(window.location.hash.slice(1))
    anchor?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Achievements />
        <Contact />
        <Services />
      </main>
      <Footer />
    </>
  )
}

export default Home
