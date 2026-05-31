import { createFileRoute, Link } from '@tanstack/react-router'
import { Calculator, Ship, Plane, Truck, Train, Anchor, Fuel } from 'lucide-react'

export const Route = createFileRoute('/calculators')({
  component: CalculatorsHub,
})

const calcs = [
  {
    href: '/calculators/shipping',
    icon: Truck,
    title: 'Freight Rate Calculator',
    desc: 'Calculate shipping rates for air, sea, land and rail freight. Compare modes and get instant cost estimates.',
    tags: ['Air', 'Sea', 'Road', 'Rail'],
    color: 'blue',
  },
  {
    href: '/calculators/fuel',
    icon: Fuel,
    title: 'Fuel Cost Calculator',
    desc: 'Estimate fuel costs for road, sea and air transport. Calculate bunker costs for ship voyages.',
    tags: ['HFO', 'MGO', 'Diesel', 'Jet Fuel'],
    color: 'amber',
  },
  {
    href: '/calculators/charter',
    icon: Anchor,
    title: 'Ship Charter Calculators',
    desc: 'Voyage estimator (P&L), Time Charter Equivalent (TCE), deadfreight, demurrage, despatch and more.',
    tags: ['Voyage', 'TCE', 'Demurrage', 'Despatch'],
    color: 'emerald',
  },
]

function CalculatorsHub() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <Calculator className="w-10 h-10 text-blue-600 mx-auto mb-3" />
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Freight & Shipping Calculators</h1>
        <p className="text-slate-500">Professional-grade tools for freight forwarders, shipbrokers, charterers and ship operators.</p>
      </div>
      <div className="grid gap-6">
        {calcs.map((c) => (
          <Link key={c.href} to={c.href} className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg hover:border-blue-300 transition-all flex items-start gap-5">
            <div className={`bg-${c.color}-100 p-3 rounded-xl flex-shrink-0`}>
              <c.icon className={`w-7 h-7 text-${c.color}-600`} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-1">{c.title}</h2>
              <p className="text-slate-500 mb-3">{c.desc}</p>
              <div className="flex flex-wrap gap-2">
                {c.tags.map((t) => (
                  <span key={t} className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded-full">{t}</span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
