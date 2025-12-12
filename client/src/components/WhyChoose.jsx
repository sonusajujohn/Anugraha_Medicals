import React from 'react'

function Card({ icon, title, desc, accent }) {
  const accents = {
    blue: 'bg-blue-50 text-blue-700',
    green: 'bg-emerald-50 text-emerald-700',
    teal: 'bg-teal-50 text-teal-700',
    pink: 'bg-pink-50 text-pink-700',
    cyan: 'bg-sky-50 text-sky-700',
    rose: 'bg-rose-50 text-rose-700',
  }
  const a = accents[accent] || accents.blue
  return (
    <div className="rounded-2xl bg-white shadow-soft border border-slate-200/60 p-5">
      <div className="flex items-start gap-4">
        <div className={`h-12 w-12 rounded-xl grid place-items-center ${a}`}>
          <span className="text-xl">{icon}</span>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
          <p className="mt-2 text-slate-600 text-sm leading-relaxed">{desc}</p>
        </div>
      </div>
    </div>
  )
}

export default function WhyChoose() {
  return (
    <section id="why" className="py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 text-blue-700 px-4 py-2 text-sm font-semibold">
            <span>💎</span>
            <span>Your Health, Our Priority—Always</span>
          </div>
        </div>

        <h2 className="mt-6 text-center text-3xl md:text-4xl font-extrabold">
          <span className="text-slate-900">Why Choose </span>
          <span className="text-brand-blue">ANUGRAHA</span>
          <span className="text-brand-teal"> MEDICALS?</span>
        </h2>
        <p className="mt-3 text-center text-slate-600 max-w-2xl mx-auto">
          Experience exceptional pharmacy service with our commitment to your health and well-being
        </p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card
            icon="💊"
            title="Comprehensive Stock"
            desc="Most essential medicines available in stock. Well-organized and easy to find what you need."
            accent="blue"
          />
          <Card
            icon="🚚"
            title="Quick Medicine Ordering"
            desc="Can't find your medicine? We'll order it immediately and have it ready within 1–2 days."
            accent="green"
          />
          <Card
            icon="👨‍⚕️"
            title="Expert Pharmacist"
            desc="Skilled, well-educated pharmacist ready to provide professional advice and guidance."
            accent="teal"
          />
          <Card
            icon="❤️"
            title="Kind & Caring Service"
            desc="Friendly staff who treat every customer with care, patience, and respect."
            accent="pink"
          />
          <Card
            icon="⭐"
            title="Clean & Organized"
            desc="Very neat and well-maintained medical store with a professional, hygienic environment."
            accent="cyan"
          />
          <Card
            icon="🏷️"
            title="Reasonable Pricing"
            desc="Fair and competitive prices on all medicines and healthcare products."
            accent="rose"
          />
        </div>
      </div>
    </section>
  )
}

