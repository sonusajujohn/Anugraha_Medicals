import React from 'react'

export default function FeatureBadge({ icon, label, color }) {
  const map = {
    blue: 'bg-blue-50 text-blue-700',
    teal: 'bg-emerald-50 text-emerald-700',
    green: 'bg-green-50 text-green-700',
    pink: 'bg-pink-50 text-pink-700',
  }[color || 'blue']
  return (
    <div className={`badge ${map}`}>
      <span className="text-lg">{icon}</span>
      <span>{label}</span>
    </div>
  )
}

