import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import WhyChoose from './components/WhyChoose'
import Location from './components/Location'
import Services from './components/Services'
import CallToOrder from './components/CallToOrder'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <WhyChoose />
      <Location />
      <Services />
      <CallToOrder />
      <Contact />
      <Footer />
    </div>
  )
}
