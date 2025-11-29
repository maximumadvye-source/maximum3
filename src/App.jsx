import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Clients from './components/Clients'
import Team from './components/Team'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App(){
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <Services />
        <Clients />
        <Team />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
