import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import HowWeWork from './components/HowWeWork'
import Proof from './components/Proof'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'

function App() {
  return (
    <div className="bg-dark min-h-screen text-light selection:bg-primary selection:text-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <HowWeWork />
        <Proof />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}

export default App
