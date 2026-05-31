import { createFileRoute, Link } from '@tanstack/react-router'
import { FileText, Download, ExternalLink, Search, BookOpen, Shield, Anchor } from 'lucide-react'

export const Route = createFileRoute('/documents')({
  component: DocumentsLibrary,
})

const CATEGORIES = [
  {
    id: 'icc',
    label: 'ICC / Incoterms',
    icon: BookOpen,
    color: 'blue',
    desc: 'International Chamber of Commerce rules and trade terms',
    docs: [
      { title: 'Incoterms® 2020 — Complete Rules', desc: 'The latest edition of the 11 trade terms defining delivery obligations, risk transfer and costs. EXW, FCA, CPT, CIP, DAP, DPU, DDP, FAS, FOB, CFR, CIF.', type: 'PDF', pages: 92, free: false, source: 'ICC Publications' },
      { title: 'Incoterms® 2020 — Quick Reference Chart', desc: 'One-page visual summary of all 11 Incoterms rules with obligation breakdowns for buyers and sellers.', type: 'PDF', pages: 1, free: true, source: 'ICC' },
      { title: 'ICC Model International Sale Contract', desc: 'Standard form contract for international sale of goods. Includes all key clauses: delivery, price, payment, warranties, force majeure, dispute resolution.', type: 'DOCX', pages: 18, free: false, source: 'ICC' },
      { title: 'ICC Uniform Customs and Practice (UCP 600)', desc: 'Rules governing documentary credits (Letters of Credit) — the standard for international trade finance.', type: 'PDF', pages: 48, free: false, source: 'ICC Banking Commission' },
      { title: 'eUCP Version 2.0', desc: 'Supplement to UCP 600 for electronic presentation of trade documents.', type: 'PDF', pages: 12, free: false, source: 'ICC' },
      { title: 'ICC Force Majeure Clause 2020', desc: 'Standard force majeure and hardship clauses for international contracts.', type: 'PDF', pages: 8, free: true, source: 'ICC' },
    ],
  },
  {
    id: 'bimco',
    label: 'BIMCO Contracts',
    icon: Anchor,
    color: 'emerald',
    desc: 'Baltic and International Maritime Council standard contracts',
    docs: [
      { title: 'GENCON — General Voyage Charter Party', desc: 'The most widely used voyage charter party for dry cargo ships. Covers freight, loading/discharging, demurrage, cancellation.', type: 'PDF', pages: 6, free: true, source: 'BIMCO' },
      { title: 'NYPE 2015 — New York Produce Exchange Time Charter', desc: 'Standard time charter party. Covers hire payment, off-hire, employment, maintenance, redelivery.', type: 'PDF', pages: 10, free: false, source: 'BIMCO' },
      { title: 'BARECON 2017 — Bareboat Charter Party', desc: 'Standard form bareboat (demise) charter party for ship leasing arrangements.', type: 'PDF', pages: 14, free: false, source: 'BIMCO' },
      { title: 'SUPPLYTIME 2017 — Offshore Supply Vessel Time Charter', desc: 'Standard time charter party for offshore support vessels.', type: 'PDF', pages: 16, free: false, source: 'BIMCO' },
      { title: 'BIMCO Electronic Bill of Lading Rules', desc: 'Rules for the use of electronic bills of lading including terms of use and liability.', type: 'PDF', pages: 4, free: true, source: 'BIMCO' },
      { title: 'CONGENBILL — Voyage Charter Bill of Lading', desc: 'Standard bill of lading for use with GENCON voyage charter parties.', type: 'PDF', pages: 2, free: true, source: 'BIMCO' },
      { title: 'BIMCO Standard Tow Voyage Charter Party (TOWVOY)', desc: 'For ocean towing operations. Covers hire, indemnity, limits of liability.', type: 'PDF', pages: 8, free: false, source: 'BIMCO' },
    ],
  },
  {
    id: 'fonasba',
    label: 'FONASBA / Agency',
    icon: Shield,
    color: 'violet',
    desc: 'Federation of National Associations of Ship Brokers and Agents',
    docs: [
      { title: 'FONASBA Standard Agency Appointment', desc: 'Standard form appointment of ship\'s agent including scope of duties, remuneration, termination.', type: 'PDF', pages: 4, free: true, source: 'FONASBA' },
      { title: 'FONASBA Standard Liner Agency Agreement', desc: 'Comprehensive liner agency agreement covering appointment, authority, remuneration, accounts.', type: 'PDF', pages: 12, free: false, source: 'FONASBA' },
      { title: 'BIMCO / FONASBA Crew Agreement — CREWMAN B', desc: 'Standard crew employment agreement (company-employed seafarers) incorporating MLC 2006.', type: 'PDF', pages: 8, free: false, source: 'BIMCO/FONASBA' },
      { title: 'FONASBA General Average York-Antwerp Rules 2016', desc: 'Rules governing general average adjustments in shipping — the international standard.', type: 'PDF', pages: 14, free: true, source: 'CMI/FONASBA' },
    ],
  },
  {
    id: 'bills',
    label: 'Bills of Lading & Sea Waybills',
    icon: FileText,
    color: 'amber',
    desc: 'Standard transport documents for sea freight',
    docs: [
      { title: 'Combined Transport Bill of Lading (Multimodal)', desc: 'Standard multimodal B/L covering multiple modes of transport under a single document.', type: 'PDF', pages: 2, free: true, source: 'FIATA' },
      { title: 'FIATA Multimodal Transport Bill of Lading (FBL)', desc: 'FIATA standard bill of lading for freight forwarders acting as contractual carrier.', type: 'PDF', pages: 2, free: true, source: 'FIATA' },
      { title: 'CMI Uniform Rules for Sea Waybills', desc: 'International rules governing non-negotiable sea transport documents.', type: 'PDF', pages: 3, free: true, source: 'CMI' },
      { title: 'Short Form Bill of Lading', desc: 'Abbreviated bill of lading incorporating terms and conditions by reference.', type: 'DOCX', pages: 1, free: true, source: 'Standard Form' },
      { title: 'Straight Bill of Lading', desc: 'Non-negotiable bill of lading naming a specific consignee — used where title transfer is not required.', type: 'DOCX', pages: 2, free: true, source: 'Standard Form' },
    ],
  },
  {
    id: 'tanker',
    label: 'Tanker Charter Parties',
    icon: Anchor,
    color: 'red',
    desc: 'Standard contracts for liquid bulk (oil, chemicals, gas)',
    docs: [
      { title: 'ASBATANKVOY — Tanker Voyage Charter Party', desc: 'Standard voyage charter party for tanker tonnage. Covers freight, laytime, demurrage, pumping warranties.', type: 'PDF', pages: 8, free: true, source: 'ASBA' },
      { title: 'SHELLVOY 6 — Shell Tanker Voyage Charter Party', desc: 'Shell\'s standard tanker voyage charter form used in crude oil and products trading.', type: 'PDF', pages: 12, free: false, source: 'Shell International' },
      { title: 'STB — Standard Tanker Booking Note', desc: 'BIMCO standard booking note for tanker tonnage, used before issue of full charter party.', type: 'PDF', pages: 2, free: true, source: 'BIMCO' },
      { title: 'Tanker Time Charter — Shelltime 4', desc: 'Shell standard time charter party for oil tankers.', type: 'PDF', pages: 16, free: false, source: 'Shell International' },
    ],
  },
]

function DocumentsLibrary() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2 mb-2">
          <FileText className="w-8 h-8 text-red-600" /> Contract & Document Library
        </h1>
        <p className="text-slate-500">Downloadable ICC contracts, BIMCO/FONASBA charter parties, Bills of Lading and standard shipping documents</p>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl p-4 shadow-sm mb-8 flex gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input placeholder="Search documents..." className="w-full pl-9 pr-4 py-2 border rounded-lg text-sm" />
        </div>
        <div className="flex gap-2">
          {['All', 'Free', 'ICC', 'BIMCO', 'FONASBA'].map((f) => (
            <button key={f} className={`px-3 py-2 rounded-lg text-sm font-medium ${f === 'All' ? 'bg-red-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>{f}</button>
          ))}
        </div>
      </div>

      <div className="space-y-8">
        {CATEGORIES.map((cat) => (
          <div key={cat.id}>
            <div className={`flex items-center gap-3 mb-4 pb-3 border-b-2 border-${cat.color}-200`}>
              <div className={`bg-${cat.color}-100 p-2 rounded-lg`}>
                <cat.icon className={`w-5 h-5 text-${cat.color}-600`} />
              </div>
              <div>
                <h2 className={`font-bold text-lg text-${cat.color}-800`}>{cat.label}</h2>
                <p className="text-xs text-slate-500">{cat.desc}</p>
              </div>
            </div>
            <div className="grid gap-3">
              {cat.docs.map((doc) => (
                <div key={doc.title} className="bg-white rounded-xl p-4 shadow-sm flex items-start justify-between gap-4 hover:shadow-md transition-shadow">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-0.5 text-xs rounded font-mono font-bold ${doc.type === 'PDF' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>{doc.type}</span>
                      <span className="text-xs text-slate-400">{doc.pages} {doc.pages === 1 ? 'page' : 'pages'}</span>
                      <span className="text-xs text-slate-400">· {doc.source}</span>
                      {doc.free && <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs rounded-full font-medium">FREE</span>}
                    </div>
                    <h3 className="font-semibold text-slate-900 text-sm mb-1">{doc.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{doc.desc}</p>
                  </div>
                  <div className="flex-shrink-0">
                    {doc.free ? (
                      <Link to="/auth/signup" className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-3 py-2 rounded-lg font-medium">
                        <Download className="w-3.5 h-3.5" /> Download
                      </Link>
                    ) : (
                      <Link to="/auth/signup" className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 py-2 rounded-lg font-medium">
                        <ExternalLink className="w-3.5 h-3.5" /> Subscribe
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-gradient-to-r from-slate-800 to-blue-900 text-white rounded-xl p-8 text-center">
        <FileText className="w-10 h-10 mx-auto mb-3 text-blue-300" />
        <h3 className="font-bold text-xl mb-2">Unlock Full Document Library</h3>
        <p className="text-slate-300 mb-6 max-w-2xl mx-auto">Professional and Enterprise subscribers get unlimited access to all documents, including BIMCO latest editions, SHELLVOY, NYPE 2015, and specialist contracts.</p>
        <div className="flex justify-center gap-3 flex-wrap">
          <Link to="/auth/signup" className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium">
            Start Free Trial
          </Link>
          <Link to="/" className="bg-white/10 hover:bg-white/20 text-white px-6 py-2.5 rounded-lg font-medium">
            View Pricing
          </Link>
        </div>
      </div>
    </div>
  )
}
