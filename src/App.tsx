import { useEffect } from 'react'
import About from './components/About'
// import BgSwitcher from './components/BgSwitcher' // hero background switcher, off for now (see OPTIONS_AND_CHECKPOINTS.md)
import Contact from './components/Contact'
import CursorGlow from './components/CursorGlow'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Nav from './components/Nav'
import Path from './components/Path'
import Stack from './components/Stack'
import Work from './components/Work'
import { startScrollEngine } from './lib/scroll'

export default function App() {
  // smooth scroll + one rAF loop for every scroll-driven scene
  useEffect(() => startScrollEngine(), [])

  // hero entrance: wait for fonts (max ~2.2s), then play once
  useEffect(() => {
    const root = document.documentElement
    let done = false
    const go = () => {
      if (done) return
      done = true
      requestAnimationFrame(() => root.classList.add('loaded'))
    }
    Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 2200))]).then(go)
    const failsafe = setTimeout(go, 3500)
    return () => clearTimeout(failsafe)
  }, [])

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <CursorGlow />
      <Nav />
      {/* <BgSwitcher /> */}
      <main id="top">
        <Hero />
        <About />
        <Work />
        <Stack />
        <Path />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
