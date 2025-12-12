import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200">
      <div className="mx-auto max-w-7xl px-6 py-12 grid md:grid-cols-3 gap-10">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-brand-blue/20 grid place-items-center"><span className="text-brand-blue text-2xl">✚</span></div>
            <div>
              <div className="text-xl font-bold tracking-tight text-white">ANUGRAHA</div>
              <div className="text-sm text-brand-teal -mt-1">Medicals</div>
            </div>
          </div>
          <p>Your trusted neighborhood pharmacy serving the Kulathoor community with care, quality medicines, and exceptional service since many years.</p>
          <div className="text-yellow-400">★★★★★ <span className="text-slate-300">4.9/5 Rating</span></div>
        </div>

        <div>
          <div className="font-semibold mb-3 text-white">Quick Links</div>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#about" className="hover:text-white">About Us</a></li>
            <li><a href="#services" className="hover:text-white">Services</a></li>
            <li><a href="#reviews" className="hover:text-white">Reviews</a></li>
            <li><a href="#gallery" className="hover:text-white">Gallery</a></li>
            <li><a href="#contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        <div>
          <div className="font-semibold mb-3 text-white">Contact Us</div>
          <ul className="space-y-2">
            <li>📍 Arasummodu junction, near UST back gate, opposite Kerala Gramin Bank, Kulathoor, Thiruvananthapuram - 695583</li>
            <li>📞 095446 53378</li>
            <li>🕘 9 AM - 10 PM (Every Day)</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-6 text-sm text-slate-400">© 2025 ANUGRAHA Medicals. All rights reserved.</div>
      </div>
    </footer>
  )
}

