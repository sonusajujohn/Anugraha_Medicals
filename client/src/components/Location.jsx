import React from 'react'

function Point({ icon, title, desc, color }) {
  const map = {
    green: 'bg-emerald-100 text-emerald-700',
    blue: 'bg-blue-100 text-blue-700',
    purple: 'bg-fuchsia-100 text-fuchsia-700',
  }
  const badge = map[color] || map.blue
  return (
    <div className="flex items-start gap-3">
      <div className={`h-8 w-8 rounded-full grid place-items-center ${badge}`}>{icon}</div>
      <div>
        <div className="font-semibold text-slate-800">{title}</div>
        <div className="text-slate-600 text-sm">{desc}</div>
      </div>
    </div>
  )
}

export default function Location() {
  return (
    <section id="location" className="bg-hero py-16">
      <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-10 items-center">
        {/* Images */}
        <div className="space-y-4">
          <img
            src="https://images.unsplash.com/photo-1586015555750-6f26dd2d3a06?q=80&w=1200&auto=format&fit=crop"
            alt="Pharmacy counter"
            className="w-full h-[280px] object-cover rounded-2xl shadow-soft"
          />
          <div className="grid grid-cols-2 gap-4 relative">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop"
              alt="Medicine shelves"
              className="w-full h-[160px] object-cover rounded-2xl shadow"
            />
            <img
              src="https://images.unsplash.com/photo-1580894908361-96719533a7d1?q=80&w=800&auto=format&fit=crop"
              alt="Customer service"
              className="w-full h-[160px] object-cover rounded-2xl shadow"
            />
            <div className="absolute left-1/2 -translate-x-1/2 -bottom-4 bg-white rounded-full shadow-soft px-4 py-2 border border-blue-200">
              <div className="text-slate-600 text-xs">Trusted by</div>
              <div className="text-brand-blue font-bold text-lg leading-none">1000+ <span className="font-medium text-slate-600 text-sm">Families</span></div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 text-blue-700 px-4 py-2 text-sm font-semibold">
            <span>📍</span>
            <span>Conveniently Located</span>
          </div>
          <h2 className="mt-5 text-3xl md:text-4xl font-extrabold leading-tight">
            <span className="text-slate-900">Your Nearby Pharmacy for </span>
            <span className="text-brand-blue">Trusted Care</span>
          </h2>
          <p className="mt-3 text-slate-600 max-w-xl">
            Located at Arasummodu junction, near UST back gate and opposite Kerala Gramin Bank, we've been serving the Kulathoor community with dedication and care for years.
          </p>

          <div className="mt-6 space-y-4">
            <Point icon="✅" title="Easy to Find" desc="Prime location at Arasummodu junction, easily accessible from all directions" color="green" />
            <Point icon="🕘" title="Extended Hours" desc="Open every day from 8 AM to 10 PM for your convenience" color="blue" />
            <Point icon="🤝" title="Community Focused" desc="Building lasting relationships with every customer we serve" color="purple" />
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Anugraha+Medicals+Arasummodu"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex btn btn-primary"
          >
            Get Directions
          </a>
        </div>
      </div>
    </section>
  )
}

