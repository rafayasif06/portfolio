import { useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Workflow from './components/Workflow'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { startSmoothScroll } from './lib/smoothScroll'

export default function App() {
  useEffect(() => startSmoothScroll(), [])

  return (
    <>
      <Header />
      {/* clip: nothing inside can make the page wider than the screen (hidden would break the sticky project cards) */}
      <main className="overflow-x-clip">
        <Hero />
        <Services />
        <Experience />
        <Projects />
        <Workflow />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
