import { createFileRoute, Link } from '@tanstack/react-router'
import { Users, TrendingUp, TrendingDown, Plus, Search, MapPin, Package, Phone, Mail } from 'lucide-react'

export const Route = createFileRoute('/marketplace')({
  component: Marketplace,
})

const LISTINGS = [
  { id: 1, type: 'sell', commodity: 'Bauxite', grade: 'Grade A (Al2O3 52%)', quantity: '50,000 MT/month', price: 'USD 68/DMT FOB', origin: 'Guinea', available: 'Ongoing', contact: 'Minerals West Africa Ltd', email: 'trade@mwafrica.com', phone: '+224 622 123456', specs: 'Moisture max 8%, Fe2O3 max 5%, SiO2 max 6%', color: 'amber' },
  { id: 2, type: 'buy', commodity: 'Bauxite', grade: 'Metallurgical Grade', quantity: '30,000 MT', price: 'USD 65-70/DMT CIF', origin: 'Origin flexible', available: '2026-Q3', contact: 'European Aluminium GmbH', email: 'procurement@euraluminium.de', phone: '+49 211 456789', specs: 'Al2O3 min 48%, Reactive silica max 7%', color: 'blue' },
  { id: 3, type: 'sell', commodity: 'Limestone', grade: 'High Calcium (CaCO3 98%)', quantity: '100,000 MT/month', price: 'EUR 22/MT EXW', origin: 'Germany (Ruhr)', available: 'Ongoing', contact: 'Rheinkalk GmbH', email: 'sales@rheinkalk.de', phone: '+49 2452 88 0', specs: 'CaCO3 min 98%, MgO max 0.5%, 0-8mm sizing', color: 'amber' },
  { id: 4, type: 'buy', commodity: 'Steel Scrap', grade: 'HMS 1&2 (80:20)', quantity: '5,000-10,000 MT/month', price: 'USD 380/MT CFR', origin: 'Europe preferred', available: 'Immediate', contact: 'Turkish Steel Mill Representative', email: 'scrap@habasmetal.com', phone: '+90 212 348 5000', specs: 'HMS 1&2 mixed 80/20, free of radioactivity, Zorba/shredded considered', color: 'blue' },
  { id: 5, type: 'sell', commodity: 'Palm Oil', grade: 'RBD Palm Olein (CP8)', quantity: '2,000-5,000 MT/month', price: 'USD 920/MT CIF Rotterdam', origin: 'Malaysia/Indonesia', available: 'Ongoing', contact: 'AsiaPalm Trading Pte', email: 'europe@asiapalm.sg', phone: '+65 6222 3344', specs: 'FFA max 0.1%, Moisture max 0.1%, Iodine value 56-60', color: 'amber' },
  { id: 6, type: 'buy', commodity: 'Sunflower Oil', grade: 'Crude / Refined', quantity: '1,000 MT/month', price: 'Negotiable FOB Black Sea', origin: 'Ukraine/Russia/EU', available: '2026-Q3', contact: 'Vito Alimentari SpA', email: 'oilbuying@vitoalimentari.it', phone: '+39 02 87654321', specs: 'FFA max 1.5% crude, FFA max 0.05% refined, AOM stability min 10hrs', color: 'blue' },
  { id: 7, type: 'sell', commodity: 'Copper Scrap', grade: 'Birch/Cliff + Berry', quantity: '200-500 MT/month', price: 'LME -5% delivered', origin: 'Germany/France', available: 'Monthly parcels', contact: 'EuroMetal Recycling BV', email: 'trade@eurometalrecycling.nl', phone: '+31 10 345 6789', specs: 'Birch&Cliff min 95% Cu, Berry min 96% Cu, no radioactivity', color: 'amber' },
  { id: 8, type: 'buy', commodity: 'Iron Ore', grade: 'Pellets / Sinter Feed', quantity: '500,000 MT/year', price: 'Indexed to Platts IODEX', origin: 'Brazil, Australia, Sweden', available: '2026-H2 forward', contact: 'ArcelorMittal Procurement', email: 'rawmaterials@arcelormittal.com', phone: '+352 4792 1', specs: 'Fe min 65% pellets, Fe min 60% sinter, P max 0.06%', color: 'blue' },
]

function Marketplace() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2 mb-2">
            <Users className="w-8 h-8 text-violet-600" /> Commodity Marketplace
          </h1>
          <p className="text-slate-500">Connect buyers and sellers of bulk commodities — raw minerals, metal scraps, edible oils</p>
        </div>
        <Link to="/auth/signup" className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
          <Plus className="w-4 h-4" /> Post Listing
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Active Sellers', value: '284', icon: TrendingUp, color: 'text-emerald-600' },
          { label: 'Active Buyers', value: '312', icon: TrendingDown, color: 'text-blue-600' },
          { label: 'Commodities', value: '24', icon: Package, color: 'text-amber-600' },
          { label: 'Countries', value: '47', icon: MapPin, color: 'text-violet-600' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl p-4 shadow-sm text-center">
            <s.icon className={`w-6 h-6 mx-auto mb-1 ${s.color}`} />
            <p className="text-2xl font-bold text-slate-900">{s.value}</p>
            <p className="text-xs text-slate-500">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 shadow-sm mb-6 flex flex-wrap gap-3">
        <div className="flex-1 min-w-48 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input placeholder="Search commodities..." className="w-full pl-9 pr-4 py-2 border rounded-lg text-sm" />
        </div>
        <div className="flex gap-2">
          {['All', 'Buy', 'Sell'].map((f) => (
            <button key={f} className={`px-4 py-2 rounded-lg text-sm font-medium ${f === 'All' ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>{f}</button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {['Minerals', 'Metal Scrap', 'Edible Oils'].map((cat) => (
            <span key={cat} className="px-3 py-1.5 bg-slate-50 border text-xs text-slate-500 rounded-full cursor-pointer hover:bg-slate-100">{cat}</span>
          ))}
        </div>
      </div>

      <div className="grid gap-4">
        {LISTINGS.map((l) => (
          <div key={l.id} className={`bg-white rounded-xl p-5 shadow-sm border-l-4 ${l.type === 'sell' ? 'border-l-amber-500' : 'border-l-blue-500'}`}>
            <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${l.type === 'sell' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>
                    {l.type === 'sell' ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                    {l.type.toUpperCase()}
                  </span>
                  <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded-full font-medium">{l.commodity}</span>
                </div>
                <h3 className="font-bold text-slate-900 text-lg">{l.grade}</h3>
                <div className="flex flex-wrap gap-4 mt-1 text-sm text-slate-500">
                  <span><strong className="text-slate-700">Qty:</strong> {l.quantity}</span>
                  <span><strong className="text-slate-700">Origin:</strong> {l.origin}</span>
                  <span><strong className="text-slate-700">Avail:</strong> {l.available}</span>
                </div>
                <p className="text-xs text-slate-400 mt-2 italic">Specs: {l.specs}</p>
              </div>
              <div className="text-right min-w-40">
                <p className="text-lg font-bold text-violet-600 mb-1">{l.price}</p>
                <p className="text-sm font-medium text-slate-700">{l.contact}</p>
                <div className="flex gap-2 mt-2 justify-end">
                  <a href={`mailto:${l.email}`} className="flex items-center gap-1 text-xs text-slate-500 hover:text-blue-600 border px-2 py-1 rounded">
                    <Mail className="w-3 h-3" /> {l.email}
                  </a>
                </div>
                <a href={`tel:${l.phone}`} className="flex items-center gap-1 text-xs text-slate-500 hover:text-emerald-600 mt-1 justify-end">
                  <Phone className="w-3 h-3" /> {l.phone}
                </a>
                <Link to="/auth/signup" className="mt-2 block text-center text-xs bg-violet-600 text-white py-1.5 rounded-lg hover:bg-violet-700">
                  Express Interest
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-violet-50 border border-violet-200 rounded-xl p-6 text-center">
        <h3 className="font-bold text-violet-900 mb-2">Post Your Buy / Sell Requirements</h3>
        <p className="text-violet-700 text-sm mb-4">Register free to post listings, access buyer/seller contacts, and get matched automatically.</p>
        <Link to="/auth/signup" className="inline-flex items-center gap-2 bg-violet-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-violet-700">
          <Plus className="w-4 h-4" /> Create Free Account
        </Link>
      </div>
    </div>
  )
}
