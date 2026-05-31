import { createFileRoute, Link } from '@tanstack/react-router'
import {
  Ship,
  Plane,
  Train,
  Truck,
  Calculator,
  Users,
  FileText,
  Package,
  ArrowRight,
  CheckCircle,
  Globe,
  Anchor,
  BarChart3,
  Star,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home,
})

const features = [
  {
    icon: Calculator,
    title: 'Multi-Modal Calculators',
    desc: 'Instant rate calculations for air, sea, land and rail freight. Fuel cost estimators and ship chartering tools.',
    color: 'bg-blue-100 text-blue-700',
  },
  {
    icon: Package,
    title: 'Load Board',
    desc: 'Post and find cargo across Europe. Match loads with the right carriers for optimal routing and cost.',
    color: 'bg-emerald-100 text-emerald-700',
  },
  {
    icon: Truck,
    title: 'Carrier Directory',
    desc: 'Verified directory of European shipping companies, freight forwarders and transport operators with full contact details.',
    color: 'bg-amber-100 text-amber-700',
  },
  {
    icon: Users,
    title: 'Commodity Marketplace',
    desc: 'Connect buyers and sellers of raw minerals, metal scraps, edible oils and other bulk commodities.',
    color: 'bg-violet-100 text-violet-700',
  },
  {
    icon: FileText,
    title: 'Contract Library',
    desc: 'Downloadable ICC contracts, BIMCO/FONASBA charter parties, Bills of Lading and standard shipping documents.',
    color: 'bg-red-100 text-red-700',
  },
  {
    icon: BarChart3,
    title: 'Booking & Tracking',
    desc: 'Manage all your shipments in one place with booking calendar, status tracking and activity reports.',
    color: 'bg-cyan-100 text-cyan-700',
  },
]

const modes = [
  { icon: Ship, label: 'Sea Freight', desc: 'FCL, LCL, Bulk, Tanker', color: 'from-blue-600 to-blue-800' },
  { icon: Plane, label: 'Air Freight', desc: 'General, Express, Charter', color: 'from-sky-500 to-sky-700' },
  { icon: Truck, label: 'Road Freight', desc: 'FTL, LTL, Groupage', color: 'from-amber-500 to-amber-700' },
  { icon: Train, label: 'Rail Freight', desc: 'European Rail Network', color: 'from-emerald-600 to-emerald-800' },
]

const commodities = [
  'Bauxite', 'Limestone', 'Iron Ore', 'Copper Ore', 'Coal',
  'Metal Scrap', 'Steel Scrap', 'Aluminum Scrap',
  'Edible Oils', 'Palm Oil', 'Sunflower Oil', 'Soya Oil',
]

const plans = [
  {
    name: 'Free',
    price: '€0',
    period: '/month',
    features: ['5 cargo listings', 'Basic calculators', 'Carrier directory access', 'Document downloads'],
    cta: 'Get Started',
    highlight: false,
  },
  {
    name: 'Professional',
    price: '€49',
    period: '/month',
    features: ['Unlimited listings', 'Advanced calculators', 'Priority matching', 'Full document library', 'Booking management', 'Contact details access'],
    cta: 'Start Pro Trial',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: '€199',
    period: '/month',
    features: ['Everything in Pro', 'API access', 'Dedicated account manager', 'Custom integrations', 'Team accounts', 'Analytics & reporting'],
    cta: 'Contact Sales',
    highlight: false,
  },
]

function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-blue-700/30 border border-blue-500/30 rounded-full px-4 py-1.5 text-blue-300 text-sm mb-6">
            <Globe className="w-4 h-4" />
            Europe's Freight Forwarding Platform
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
            Ship Smarter Across
            <span className="text-blue-400"> Europe</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 mb-10 max-w-3xl mx-auto">
            Connect shippers, carriers, and commodity traders. Calculate freight costs, manage bookings,
            find matching loads and access industry-standard contracts — all in one platform.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/auth/signup" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-colors">
              Start Free <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/calculators/shipping" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-colors">
              <Calculator className="w-5 h-5" />
              Try Calculator
            </Link>
          </div>
        </div>
      </section>

      {/* Modes */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-800 text-center mb-8">All Shipping Modes</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {modes.map((m) => (
              <Link key={m.label} to="/calculators/shipping" className={`bg-gradient-to-br ${m.color} text-white rounded-xl p-6 text-center hover:scale-105 transition-transform`}>
                <m.icon className="w-8 h-8 mx-auto mb-2" />
                <h3 className="font-bold text-lg">{m.label}</h3>
                <p className="text-sm opacity-80">{m.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Everything You Need to Move Freight</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">A complete platform for freight forwarders, shippers, carriers, shipbrokers and commodity traders.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className={`${f.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}>
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{f.title}</h3>
                <p className="text-slate-500 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commodities */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Commodity Marketplace</h2>
            <p className="text-slate-500">Buy and sell bulk commodities. Connect with verified traders across Europe and worldwide.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {commodities.map((c) => (
              <Link key={c} to="/marketplace" className="px-4 py-2 bg-slate-100 hover:bg-blue-100 hover:text-blue-700 text-slate-700 rounded-full text-sm font-medium transition-colors">
                {c}
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link to="/marketplace" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
              Browse Marketplace <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Documents teaser */}
      <section className="py-16 px-4 bg-slate-800 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <Anchor className="w-10 h-10 text-blue-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-3">Industry Standard Contracts</h2>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
            Download ICC Incoterms® 2020, BIMCO standard contracts, FONASBA agency agreements, voyage charter parties,
            time charter parties, Bills of Lading, and Sea Waybills.
          </p>
          <Link to="/documents" className="inline-flex items-center gap-2 bg-white text-slate-900 px-6 py-3 rounded-lg font-semibold hover:bg-slate-100 transition-colors">
            <FileText className="w-5 h-5" />
            Browse Document Library
          </Link>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Simple, Transparent Pricing</h2>
            <p className="text-slate-500">Start free, scale as your business grows.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div key={plan.name} className={`rounded-xl p-8 ${plan.highlight ? 'bg-blue-600 text-white shadow-xl scale-105' : 'bg-white text-slate-900 shadow-sm'}`}>
                <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-extrabold">{plan.price}</span>
                  <span className={plan.highlight ? 'text-blue-200' : 'text-slate-400'}>{plan.period}</span>
                </div>
                <ul className="space-y-2 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <CheckCircle className={`w-4 h-4 flex-shrink-0 ${plan.highlight ? 'text-blue-200' : 'text-emerald-500'}`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/auth/signup"
                  className={`block text-center py-3 rounded-lg font-semibold transition-colors ${plan.highlight ? 'bg-white text-blue-600 hover:bg-blue-50' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-blue-600 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <Star className="w-8 h-8 mx-auto mb-4 text-yellow-300" />
          <h2 className="text-3xl font-bold mb-3">Ready to Optimise Your Freight Operations?</h2>
          <p className="text-blue-100 mb-8">Join thousands of freight professionals already using FreightHub Europe.</p>
          <Link to="/auth/signup" className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors">
            Create Free Account <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
