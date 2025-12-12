import React from 'react'

export default function CallToOrder() {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-3xl bg-gradient-to-r from-brand-blue to-brand-teal text-white p-8 shadow-soft">
          <div className="flex flex-col items-center text-center gap-5">
            <div className="h-10 w-10 rounded-full bg-white/20 grid place-items-center text-white">ℹ️</div>
            <h3 className="text-2xl font-extrabold">Can't Find Your Medicine?</h3>
            <p className="text-white/90 max-w-2xl">
              Don't worry! We will arrange and order any medicine immediately and have it delivered to our store within 1–2 days.
            </p>
            <a href="tel:+9109544653378" className="btn bg-white text-brand-blue hover:bg-blue-50 shadow">
              ☎️ Call to Order: 095446 53378
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

