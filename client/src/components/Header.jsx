import React from 'react'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-brand-blue/10 grid place-items-center">
            <span className="text-brand-blue text-2xl">✚</span>
          </div>
          <div>
            <div className="text-xl font-bold tracking-tight text-brand-navy">ANUGRAHA</div>
            <div className="text-sm text-brand-teal -mt-1">Medicals</div>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-slate-700">
          <a href="#about" className="hover:text-brand-blue">About Us</a>
          <a href="#services" className="hover:text-brand-blue">Services</a>
          <a href="#reviews" className="hover:text-brand-blue">Reviews</a>
          <a href="#contact" className="hover:text-brand-blue">Contact</a>
        </nav>

        <a href="#refill" className="btn btn-primary">Refill Your Prescription</a>
      </div>
    </header>
  )
}

