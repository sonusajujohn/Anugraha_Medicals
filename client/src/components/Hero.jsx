import React from 'react'
import FeatureBadge from './FeatureBadge'

export default function Hero() {
  return (
    <section className="bg-hero">
      <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-10 items-center py-16">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 bg-white shadow px-3 py-2 rounded-full">
            <span className="text-yellow-500">★</span>
            <span className="font-semibold">4.9/5</span>
            <span className="text-slate-500">rated by customers</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            <span className="text-brand-navy">More Than a Pharmacy, </span>
            <span className="text-brand-blue">We Care for You</span>
          </h1>

          <p className="text-slate-600 text-lg max-w-xl">
            Get all essential medicines at reasonable prices with skilled and kind staff ready to help you. Located at Arasummodu junction, serving the community with care.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <FeatureBadge icon="💊" label="Most Medicines Available" color="blue" />
            <FeatureBadge icon="💰" label="Reasonable Pricing" color="green" />
            <FeatureBadge icon="👨‍⚕️" label="Skilled Pharmacist" color="teal" />
            <FeatureBadge icon="❤️" label="Kind & Caring Service" color="pink" />
          </div>

          <div className="flex gap-4 pt-2">
            <a href="tel:+91" className="btn btn-primary">Call Now</a>
            <a href="#map" className="btn btn-outline">Locate Us</a>
          </div>

          <div className="flex items-center gap-2 text-sm text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Open every day • 9 AM – 10 PM
          </div>
        </div>

        <div className="relative">
          <div className="relative rounded-2xl overflow-hidden shadow-soft">
            <img src="https://images.unsplash.com/photo-1587858209530-a218be97a1f0?q=80&w=1200&auto=format&fit=crop" alt="Pharmacy" className="w-full h-[360px] object-cover" />
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow">
              <div className="text-brand-blue font-bold">14+ Years</div>
              <div className="text-slate-600 text-sm">Serving Community</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

