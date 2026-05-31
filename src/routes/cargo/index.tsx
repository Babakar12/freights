import { createFileRoute, Link } from '@tanstack/react-router'
import { Package, Plus, Filter, MapPin, Weight, Calendar, Ship, Plane, Truck, Train, Phone, Mail } from 'lucide-react'

export const Route = createFileRoute('/cargo')({
  component: CargoBoard,
})

const SAMPLE_CARGO = [
  { id: 1, title: 'Bauxite Ore — 25,000 MT', commodity: 'Bauxite', mode: 'sea', origin: 'Conakry, Guinea', destination: 'Hamburg, Germany', weight: '25,000 MT', readyDate: '2026-06-15', status: 'active', contact: 'Minerals Trading GmbH', email: 'trade@mineralsgmbh.de', phone: '+49 40 123456', price: 'Negotiable', incoterm: 'FOB' },
  { id: 2, title: 'Metal Scrap — 500 MT', commodity: 'Steel Scrap', mode: 'road', origin: 'Duisburg, Germany', destination: 'Katowice, Poland', weight: '500 MT', readyDate: '2026-06-08', status: 'active', contact: 'Euro Scrap BV', email: 'ops@euroscrap.nl', phone: '+31 10 9876543', price: 'EUR 180/MT', incoterm: 'FCA' },
  { id: 3, title: 'Edible Palm Oil — 2,000 MT', commodity: 'Palm Oil', mode: 'sea', origin: 'Rotterdam, Netherlands', destination: 'Felixstowe, UK', weight: '2,000 MT', readyDate: '2026-06-20', status: 'active', contact: 'Olivia Oils BV', email: 'freight@oliviaoils.com', phone: '+31 10 111222', price: 'USD 32/MT', incoterm: 'CIF' },
  { id: 4, title: 'Limestone — 10,000 MT', commodity: 'Limestone', mode: 'rail', origin: 'Vienna, Austria', destination: 'Prague, Czech Republic', weight: '10,000 MT', readyDate: '2026-07-01', status: 'active', contact: 'Alp Minerals AG', email: 'logistics@alpminerals.at', phone: '+43 1 234567', price: 'EUR 12/MT', incoterm: 'DAP' },
  { id: 5, title: 'Sunflower Oil — 800 MT', commodity: 'Sunflower Oil', mode: 'road', origin: 'Odessa, Ukraine', destination: 'Constanta, Romania', weight: '800 MT', readyDate: '2026-06-10', status: 'active', contact: 'AgroTrade LLC', email: 'export@agrotrade.ua', phone: '+380 48 888999', price: 'USD 920/MT', incoterm: 'EXW' },
  { id: 6, title: 'Aluminum Scrap — 200 MT', commodity: 'Aluminum Scrap', mode: 'sea', origin: 'Marseille, France', destination: 'Barcelona, Spain', weight: '200 MT', readyDate: '2026-06-25', status: 'active', contact: 'Recyclux SAS', email: 'info@recyclux.fr', phone: '+33 4 91 123456', price: 'EUR 1,200/MT', incoterm: 'FOB' },
  { id: 7, title: 'Iron Ore Concentrate — 50,000 MT', commodity: 'Iron Ore', mode: 'sea', origin: 'Bremerhaven, Germany', destination: 'Ijmuiden, Netherlands', weight: '50,000 MT', readyDate: '2026-07-10', status: 'active', contact: 'NordSea Trading', email: 'chartering@nordsea.de', phone: '+49 421 987654', price: 'USD 45/MT', incoterm: 'CIF' },
  { id: 8, title: 'Soya Oil — 1,500 MT', commodity: 'Soya Oil', mode: 'air', origin: 'Frankfurt Airport', destination: 'Dubai Airport', weight: '1,500 MT', readyDate: '2026-06-12', status: 'active', contact: 'GreenOils International', email: 'export@greenoils.com', phone: '+49 69 444555', price: 'USD 1,100/MT', incoterm: 'CIP' },
]

const modeIcon: Record<string, any> = { sea: Ship, air: Plane, road: Truck, rail: Train }
const modeColor: Record<string, string> = { sea: 'bg-blue-100 text-blue-700', air: 'bg-sky-100 text-sky-700', road: 'bg-amber-100 text-amber-700', rail: 'bg-emerald-100 text-emerald-700' }

function CargoBoard() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
            <Package className="w-8 h-8 text-blue-600" /> Cargo Load Board
          </h1>
          <p className="text-slate-500 mt-1">Available cargo across Europe — connect with shippers and post your loads</p>
        </div>
        <Link to="/auth/signup" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
          <Plus className="w-4 h-4" /> Post Cargo
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 shadow-sm mb-6 flex flex-wrap gap-3 items-center">
        <Filter className="w-4 h-4 text-slate-400" />
        {['All Modes', 'Sea', 'Road', 'Rail', 'Air'].map((f) => (
          <button key={f} className={`px-3 py-1.5 rounded-full text-sm font-medium ${f === 'All Modes' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>{f}</button>
        ))}
        <div className="ml-auto flex gap-2">
          {['Bauxite', 'Metal Scrap', 'Edible Oil', 'Limestone'].map((c) => (
            <span key={c} className="px-2 py-1 bg-slate-50 border text-xs text-slate-500 rounded-full">{c}</span>
          ))}
        </div>
      </div>

      {/* Listings */}
      <div className="grid gap-4">
        {SAMPLE_CARGO.map((cargo) => {
          const Icon = modeIcon[cargo.mode]
          return (
            <div key={cargo.id} className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow border border-slate-100">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${modeColor[cargo.mode]}`}>
                      <Icon className="w-3 h-3" /> {cargo.mode.toUpperCase()}
                    </span>
                    <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full text-xs">{cargo.commodity}</span>
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full text-xs">{cargo.incoterm}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg">{cargo.title}</h3>
                  <div className="flex flex-wrap gap-4 mt-2 text-sm text-slate-500">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {cargo.origin} → {cargo.destination}</span>
                    <span className="flex items-center gap-1"><Weight className="w-3.5 h-3.5" /> {cargo.weight}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> Ready: {cargo.readyDate}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-blue-600">{cargo.price}</p>
                  <p className="text-xs text-slate-400 mt-1">{cargo.contact}</p>
                  <div className="flex gap-2 mt-2">
                    <a href={`mailto:${cargo.email}`} className="flex items-center gap-1 text-xs text-slate-500 hover:text-blue-600 border px-2 py-1 rounded">
                      <Mail className="w-3 h-3" /> Email
                    </a>
                    <a href={`tel:${cargo.phone}`} className="flex items-center gap-1 text-xs text-slate-500 hover:text-emerald-600 border px-2 py-1 rounded">
                      <Phone className="w-3 h-3" /> Call
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
        <h3 className="font-bold text-blue-900 mb-2">Post Your Cargo</h3>
        <p className="text-blue-700 text-sm mb-4">Register to post unlimited cargo listings and get matched with verified carriers across Europe.</p>
        <Link to="/auth/signup" className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700">
          <Plus className="w-4 h-4" /> Create Free Account
        </Link>
      </div>
    </div>
  )
}
