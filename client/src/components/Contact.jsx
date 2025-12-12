import React from 'react'

function InfoCard({ icon, title, body }) {
  return (
    <div className="rounded-2xl bg-white/10 backdrop-blur border border-white/20 p-5 text-white">
      <div className="flex items-start gap-4">
        <div className="h-10 w-10 rounded-full bg-white/20 grid place-items-center">{icon}</div>
        <div>
          <div className="font-semibold text-white/95">{title}</div>
          <div className="text-white/80">{body}</div>
        </div>
      </div>
    </div>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="relative py-16">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-blue via-blue-800 to-brand-teal" />
      <div className="absolute inset-0 -z-10 opacity-20" style={{backgroundImage:'radial-gradient(#fff 1px, transparent 1px)',backgroundSize:'24px 24px'}} />

      <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/20 text-white px-4 py-2 text-sm font-semibold">💬 Get in Touch</div>
          <h2 className="mt-5 text-3xl md:text-4xl font-extrabold text-white">Visit Us or Call for Any Medical Needs</h2>
          <p className="mt-3 text-white/80 max-w-xl">Our friendly team is ready to assist you with all your healthcare requirements. Visit our store or give us a call during our operating hours.</p>

          <div className="mt-6 space-y-4">
            <InfoCard icon="📞" title="Call Us Now" body="095446 53378" />
            <InfoCard icon="🕘" title="Operating Hours" body="9 AM – 10 PM • Open Every Day" />
            <InfoCard icon="📍" title="Visit Our Store" body="Arasummodu junction, near UST back gate, opposite Kerala Gramin Bank, Kulathoor, Thiruvananthapuram - 695583" />
          </div>

          <a href="https://www.google.com/maps/search/?api=1&query=Anugraha+Medicals+Arasummodu" target="_blank" rel="noreferrer" className="mt-8 inline-flex btn bg-white text-brand-blue hover:bg-blue-50">
            ▸ View Map & Directions
          </a>
        </div>

        <div>
          <div className="relative rounded-2xl overflow-hidden shadow-soft">
            <img src="https://images.unsplash.com/photo-1582560471736-8d8d06083b6d?q=80&w=1200&auto=format&fit=crop" alt="Customer service" className="w-full h-[320px] object-cover" />
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-4 py-2 rounded-xl shadow">
              <div className="text-slate-700 text-sm">Customer Rating</div>
              <div className="flex items-center gap-2">
                <span className="text-yellow-500">★★★★★</span>
                <span className="font-semibold text-slate-900">4.9/5</span>
                <span className="text-brand-blue font-semibold">10+ Reviews</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

