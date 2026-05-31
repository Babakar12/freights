import { createFileRoute, Link } from '@tanstack/react-router'
import { Truck, Ship, Globe, Phone, Mail, ExternalLink, Star, Filter, Search } from 'lucide-react'

export const Route = createFileRoute('/carriers')({
  component: CarriersDirectory,
})

const CARRIERS = [
  { id: 1, name: 'DB Schenker', type: 'Freight Forwarder & Logistics', country: 'Germany', city: 'Frankfurt', phone: '+49 69 77000', email: 'info@dbschenker.com', website: 'www.dbschenker.com', modes: ['road', 'rail', 'air', 'sea'], routes: 'Europe, Asia, Americas, Africa', fleet: 'Global network, 76,000+ employees', certifications: 'ISO 9001, AEO, IATA', rating: 4.7, verified: true, desc: 'One of the world\'s leading logistics providers, offering comprehensive freight solutions across all transport modes.' },
  { id: 2, name: 'Hapag-Lloyd', type: 'Ocean Carrier', country: 'Germany', city: 'Hamburg', phone: '+49 40 3001 0', email: 'info@hlag.com', website: 'www.hapag-lloyd.com', modes: ['sea'], routes: 'Global ocean freight, all major trade lanes', fleet: '250+ vessels, 1.9M TEU capacity', certifications: 'ISO 14001, ISM, ISPS', rating: 4.6, verified: true, desc: 'One of the world\'s leading container liner shipping companies operating on all ocean trade lanes.' },
  { id: 3, name: 'Geodis', type: 'Freight Forwarder & 3PL', country: 'France', city: 'Paris', phone: '+33 1 42 45 84 00', email: 'europe@geodis.com', website: 'www.geodis.com', modes: ['road', 'air', 'sea'], routes: 'Europe-wide, global reach', fleet: '40,000+ staff globally', certifications: 'ISO 9001, GDP, AEO', rating: 4.5, verified: true, desc: 'Leading French transport and logistics company offering end-to-end supply chain solutions across Europe.' },
  { id: 4, name: 'CMA CGM', type: 'Ocean Carrier', country: 'France', city: 'Marseille', phone: '+33 4 88 91 90 00', email: 'agencies@cma-cgm.com', website: 'www.cma-cgm.com', modes: ['sea', 'air'], routes: 'Global container shipping, 420+ ports', fleet: '580+ vessels, 3.4M TEU', certifications: 'ISO 14064, ISM', rating: 4.5, verified: true, desc: 'Third largest container shipping company in the world, operating on 250 shipping routes.' },
  { id: 5, name: 'DSV A/S', type: 'Global Logistics', country: 'Denmark', city: 'Hedehusene', phone: '+45 43 20 30 40', email: 'info@dsv.com', website: 'www.dsv.com', modes: ['road', 'air', 'sea'], routes: 'Global, 90+ countries', fleet: '60,000+ employees, 1,500+ locations', certifications: 'ISO 9001, AEO, TAPA', rating: 4.6, verified: true, desc: 'One of the world\'s largest transport and logistics companies, headquartered in Denmark.' },
  { id: 6, name: 'DFDS', type: 'Ferry & Freight', country: 'Denmark', city: 'Copenhagen', phone: '+45 33 42 30 00', email: 'freight@dfds.com', website: 'www.dfds.com', modes: ['sea', 'road'], routes: 'North Sea, Baltic Sea, North Atlantic', fleet: '70+ freight ships', certifications: 'ISO 14001, MLC 2006', rating: 4.4, verified: true, desc: 'Leading ferry operator and freight transport company across the North Sea and Baltic routes.' },
  { id: 7, name: 'Rhenus Logistics', type: 'Freight & Logistics', country: 'Germany', city: 'Holzwickede', phone: '+49 2301 29 0', email: 'info@de.rhenus.com', website: 'www.rhenus.com', modes: ['road', 'rail', 'sea', 'air'], routes: 'Europe-wide, 60+ countries', fleet: '33,000+ employees', certifications: 'ISO 9001, AEO', rating: 4.3, verified: true, desc: 'Comprehensive logistics group offering warehousing, transport and port logistics across Europe.' },
  { id: 8, name: 'Novatek Shipping', type: 'Bulk Shipping', country: 'Netherlands', city: 'Rotterdam', phone: '+31 10 456 7890', email: 'chartering@novatek-shipping.nl', website: 'www.novatek-shipping.nl', modes: ['sea'], routes: 'Europe, North Africa, Middle East', fleet: '8 bulk carriers (Handysize-Supramax)', certifications: 'ISM, ISO 9001', rating: 4.2, verified: false, desc: 'Specialist bulk carrier operator serving European and Mediterranean routes with competitive rates.' },
  { id: 9, name: 'PCC Intermodal', type: 'Rail & Intermodal', country: 'Poland', city: 'Szczecin', phone: '+48 91 812 00 00', email: 'info@pcc-intermodal.pl', website: 'www.pcc-intermodal.pl', modes: ['rail', 'road'], routes: 'Pan-European rail network', fleet: '150+ rail wagons', certifications: 'EN ISO 9001', rating: 4.1, verified: true, desc: 'Major intermodal operator in Central and Eastern Europe, connecting key European ports via rail.' },
  { id: 10, name: 'Lufthansa Cargo', type: 'Air Freight Carrier', country: 'Germany', city: 'Frankfurt', phone: '+49 69 696 96000', email: 'cargo@dlh.de', website: 'www.lufthansa-cargo.com', modes: ['air'], routes: 'Global air freight, 300+ destinations', fleet: '19 dedicated freighters + belly capacity', certifications: 'IATA CEIV Pharma, GDP', rating: 4.8, verified: true, desc: 'One of the world\'s leading air freight carriers operating from Frankfurt as main hub.' },
  { id: 11, name: 'Atlantic Bulk Carriers', type: 'Bulk Shipping', country: 'Greece', city: 'Piraeus', phone: '+30 210 418 5000', email: 'chartering@atlanticbulk.gr', website: 'www.atlanticbulk.gr', modes: ['sea'], routes: 'Atlantic, Mediterranean, Black Sea', fleet: '12 bulk carriers', certifications: 'ISM, TMSA', rating: 4.3, verified: true, desc: 'Greek bulk carrier operator with extensive experience in dry bulk commodities across major shipping routes.' },
  { id: 12, name: 'Ziegler Group', type: 'Freight Forwarder', country: 'Belgium', city: 'Brussels', phone: '+32 2 422 20 00', email: 'info@zieglergroup.com', website: 'www.zieglergroup.com', modes: ['road', 'sea', 'air'], routes: 'Europe, Africa, Middle East', fleet: '145+ offices, 3,000 staff', certifications: 'ISO 9001, AEO', rating: 4.2, verified: true, desc: 'Belgian family-owned freight forwarding group with 120+ years of experience across Europe and Africa.' },
]

const modeColors: Record<string, string> = { sea: 'bg-blue-100 text-blue-700', air: 'bg-sky-100 text-sky-700', road: 'bg-amber-100 text-amber-700', rail: 'bg-emerald-100 text-emerald-700' }

function CarriersDirectory() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2 mb-2">
          <Truck className="w-8 h-8 text-blue-600" /> Carrier & Logistics Directory
        </h1>
        <p className="text-slate-500">Verified European shipping companies, freight forwarders, and transport operators with full contact details</p>
      </div>

      {/* Search & Filter */}
      <div className="bg-white rounded-xl p-4 shadow-sm mb-6 flex flex-wrap gap-3">
        <div className="flex-1 relative min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input placeholder="Search carriers..." className="w-full pl-9 pr-4 py-2 border rounded-lg text-sm" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['All', 'Sea', 'Air', 'Road', 'Rail'].map((f) => (
            <button key={f} className={`px-3 py-1.5 rounded-full text-sm font-medium ${f === 'All' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>{f}</button>
          ))}
        </div>
      </div>

      <div className="grid gap-4">
        {CARRIERS.map((carrier) => (
          <div key={carrier.id} className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow border border-slate-100">
            <div className="flex flex-wrap gap-4">
              {/* Logo placeholder */}
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center flex-shrink-0">
                <Ship className="w-7 h-7 text-white" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between flex-wrap gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-slate-900 text-lg">{carrier.name}</h3>
                      {carrier.verified && <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs rounded-full">✓ Verified</span>}
                    </div>
                    <p className="text-slate-500 text-sm">{carrier.type} · {carrier.city}, {carrier.country}</p>
                  </div>
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="font-bold text-slate-700 text-sm">{carrier.rating}</span>
                  </div>
                </div>

                <p className="text-sm text-slate-600 mt-2 mb-3">{carrier.desc}</p>

                <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1"><Globe className="w-3.5 h-3.5" /> {carrier.routes}</span>
                </div>

                <div className="flex flex-wrap gap-2 mt-3">
                  {carrier.modes.map((m) => (
                    <span key={m} className={`px-2 py-0.5 text-xs rounded-full font-medium ${modeColors[m]}`}>{m.toUpperCase()}</span>
                  ))}
                  {carrier.certifications.split(', ').map((cert) => (
                    <span key={cert} className="px-2 py-0.5 text-xs rounded-full bg-slate-100 text-slate-600">{cert}</span>
                  ))}
                </div>
              </div>

              {/* Contact */}
              <div className="flex flex-col gap-2 min-w-36">
                <a href={`tel:${carrier.phone}`} className="flex items-center gap-2 text-sm text-slate-700 hover:text-blue-600">
                  <Phone className="w-4 h-4 text-slate-400" />
                  <span className="truncate">{carrier.phone}</span>
                </a>
                <a href={`mailto:${carrier.email}`} className="flex items-center gap-2 text-sm text-slate-700 hover:text-blue-600">
                  <Mail className="w-4 h-4 text-slate-400" />
                  <span className="truncate">{carrier.email}</span>
                </a>
                <span className="flex items-center gap-2 text-sm text-blue-600">
                  <ExternalLink className="w-4 h-4 text-slate-400" />
                  {carrier.website}
                </span>
                <Link to="/auth/signup" className="mt-1 text-center text-xs bg-blue-600 text-white py-1.5 rounded-lg hover:bg-blue-700">
                  Request Quote
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <p className="text-slate-500 text-sm mb-3">Showing {CARRIERS.length} of 500+ verified carriers</p>
        <Link to="/auth/signup" className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700">
          Register to Access Full Directory
        </Link>
      </div>
    </div>
  )
}
