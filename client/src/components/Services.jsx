import React from 'react'

function ServiceCard({ icon, title, desc, from, to }) {
  return (
    <div className={`rounded-2xl p-[1px] bg-gradient-to-br from-${from}-200 to-${to}-50`}>
      <div className="bg-white rounded-2xl p-5 shadow-soft border border-slate-200/60">
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 rounded-xl grid place-items-center text-brand-blue bg-blue-50">
            <span className="text-xl">{icon}</span>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
            <p className="mt-2 text-slate-600 text-sm leading-relaxed">{desc}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Services() {
  return (
    <section id="services" className="py-14">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold">
          <span className="text-slate-900">Our </span>
          <span className="text-brand-blue">Services</span>
        </h2>
        <p className="mt-3 text-center text-slate-600 max-w-2xl mx-auto">
          Comprehensive healthcare solutions for you and your family
        </p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <ServiceCard icon="℞" title="Prescription Medicines" desc="Complete range of prescription medications with proper guidance" from="blue" to="transparent" />
          <ServiceCard icon="💊" title="Over-the-Counter Medicines" desc="Common medications for everyday health needs" from="emerald" to="transparent" />
          <ServiceCard icon="💚" title="Health & Wellness Products" desc="Vitamins, supplements, and wellness essentials" from="teal" to="transparent" />
          <ServiceCard icon="👶" title="Baby Care Essentials" desc="Complete range of baby care products and infant nutrition" from="pink" to="transparent" />
          <ServiceCard icon="🩺" title="Medical Accessories" desc="Blood pressure monitors, glucometers, and other devices" from="blue" to="transparent" />
          <ServiceCard icon="🚚" title="Medicine Ordering Support" desc="We'll arrange any unavailable medicine within 1–2 days" from="emerald" to="transparent" />
        </div>
      </div>
    </section>
  )
}

