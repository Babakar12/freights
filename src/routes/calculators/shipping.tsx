import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Ship, Plane, Truck, Train, Calculator, RefreshCw, Download } from 'lucide-react'

export const Route = createFileRoute('/calculators/shipping')({
  component: ShippingCalculator,
})

const modes = [
  { id: 'sea', label: 'Sea Freight', icon: Ship },
  { id: 'air', label: 'Air Freight', icon: Plane },
  { id: 'road', label: 'Road Freight', icon: Truck },
  { id: 'rail', label: 'Rail Freight', icon: Train },
] as const

type Mode = (typeof modes)[number]['id']

const RATES: Record<Mode, { base: number; perKg: number; perCbm: number; currency: string; unit: string }> = {
  sea: { base: 350, perKg: 0.02, perCbm: 35, currency: 'USD', unit: 'per container/shipment' },
  air: { base: 120, perKg: 4.5, perCbm: 650, currency: 'USD', unit: 'per shipment' },
  road: { base: 80, perKg: 0.08, perCbm: 12, currency: 'EUR', unit: 'per truck/shipment' },
  rail: { base: 200, perKg: 0.035, perCbm: 20, currency: 'EUR', unit: 'per wagon/shipment' },
}

const SURCHARGES: Record<Mode, Array<{ name: string; pct: number }>> = {
  sea: [
    { name: 'BAF (Bunker Adjustment Factor)', pct: 8 },
    { name: 'CAF (Currency Adjustment Factor)', pct: 3 },
    { name: 'PSS (Peak Season Surcharge)', pct: 5 },
    { name: 'AMS/ENS Filing Fee', pct: 0 },
    { name: 'Port Handling (Origin)', pct: 0 },
    { name: 'Port Handling (Dest.)', pct: 0 },
  ],
  air: [
    { name: 'Fuel Surcharge', pct: 20 },
    { name: 'Security Surcharge', pct: 5 },
    { name: 'AWB Fee', pct: 0 },
  ],
  road: [
    { name: 'Fuel Surcharge', pct: 12 },
    { name: 'Road Tax', pct: 3 },
    { name: 'Driver Allowance', pct: 5 },
  ],
  rail: [
    { name: 'Infrastructure Fee', pct: 8 },
    { name: 'Handling Fee', pct: 5 },
  ],
}

const TRANSIT: Record<Mode, Record<string, string>> = {
  sea: {
    'Europe - Europe': '3-10 days',
    'Europe - North America': '14-21 days',
    'Europe - Asia': '20-30 days',
    'Europe - Africa': '15-25 days',
  },
  air: {
    'Europe - Europe': '1-2 days',
    'Europe - North America': '2-4 days',
    'Europe - Asia': '3-5 days',
    'Europe - Africa': '3-6 days',
  },
  road: {
    'Europe - Europe': '1-5 days',
  },
  rail: {
    'Europe - Europe': '2-7 days',
    'Europe - Asia': '12-18 days',
  },
}

const SEA_TYPES = ['FCL 20\'', 'FCL 40\'', 'FCL 40\' HC', 'LCL', 'Bulk', 'Tanker', 'RoRo']
const INCOTERMS = ['EXW', 'FCA', 'FAS', 'FOB', 'CFR', 'CIF', 'CPT', 'CIP', 'DAP', 'DPU', 'DDP']

function ShippingCalculator() {
  const [mode, setMode] = useState<Mode>('sea')
  const [form, setForm] = useState({
    origin: 'Hamburg',
    destination: 'Rotterdam',
    weight: '',
    volume: '',
    quantity: '1',
    cargoType: 'General',
    seaType: "FCL 20'",
    incoterm: 'FOB',
    route: 'Europe - Europe',
    includeInsurance: false,
    cargoValue: '',
  })
  const [result, setResult] = useState<null | {
    base: number
    surcharges: Array<{ name: string; amount: number }>
    total: number
    currency: string
    transit: string
    chargeableWeight: number
  }>(null)

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const toggleCheck = (k: string) => () =>
    setForm((f) => ({ ...f, [k]: !(f as any)[k] }))

  const calculate = () => {
    const r = RATES[mode]
    const wt = parseFloat(form.weight) || 0
    const vol = parseFloat(form.volume) || 0
    const qty = parseInt(form.quantity) || 1
    const chargeableWeight = mode === 'air' ? Math.max(wt, vol * 167) : Math.max(wt, vol * 1000)
    const base = (r.base + r.perKg * chargeableWeight + r.perCbm * vol) * qty
    const applicableSurcharges = SURCHARGES[mode]
    const surcharges = applicableSurcharges
      .filter((s) => s.pct > 0)
      .map((s) => ({ name: s.name, amount: Math.round(base * (s.pct / 100)) }))

    let surchargeTotal = surcharges.reduce((a, s) => a + s.amount, 0)

    if (mode === 'sea') {
      surcharges.push({ name: 'Port Handling (Origin)', amount: 150 })
      surcharges.push({ name: 'Port Handling (Dest.)', amount: 150 })
      if (form.seaType.includes('40')) surcharges.push({ name: 'Oversized Equipment Fee', amount: 120 })
      surchargeTotal += 300 + (form.seaType.includes('40') ? 120 : 0)
    }

    if (mode === 'air') {
      surcharges.push({ name: 'AWB Fee', amount: 25 })
      surchargeTotal += 25
    }

    if (form.includeInsurance) {
      const val = parseFloat(form.cargoValue) || 0
      const insurance = Math.round(val * 0.0035)
      surcharges.push({ name: 'Cargo Insurance (0.35%)', amount: insurance })
      surchargeTotal += insurance
    }

    const transit = (TRANSIT[mode] as any)[form.route] || 'Contact for estimate'
    setResult({ base: Math.round(base), surcharges, total: Math.round(base + surchargeTotal), currency: r.currency, transit, chargeableWeight: Math.round(chargeableWeight) })
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <Calculator className="w-10 h-10 text-blue-600 mx-auto mb-2" />
        <h1 className="text-3xl font-bold text-slate-900">Freight Rate Calculator</h1>
        <p className="text-slate-500">Estimate shipping costs for air, sea, road and rail freight</p>
      </div>

      {/* Mode selector */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {modes.map((m) => (
          <button
            key={m.id}
            onClick={() => { setMode(m.id); setResult(null) }}
            className={`flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition-all border-2 ${mode === m.id ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'}`}
          >
            <m.icon className="w-5 h-5" />
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Inputs */}
        <div className="bg-white rounded-xl p-6 shadow-sm space-y-4">
          <h2 className="font-bold text-slate-800 text-lg border-b pb-2">Shipment Details</h2>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium text-slate-700 mb-1 block">Origin Port/City</label>
              <input value={form.origin} onChange={set('origin')} className="w-full border rounded-lg px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 mb-1 block">Destination Port/City</label>
              <input value={form.destination} onChange={set('destination')} className="w-full border rounded-lg px-3 py-2 text-sm" />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700 mb-1 block">Route</label>
            <select value={form.route} onChange={set('route')} className="w-full border rounded-lg px-3 py-2 text-sm">
              {Object.keys(TRANSIT[mode]).map((r) => <option key={r}>{r}</option>)}
            </select>
          </div>

          {mode === 'sea' && (
            <div>
              <label className="text-sm font-medium text-slate-700 mb-1 block">Container / Shipment Type</label>
              <select value={form.seaType} onChange={set('seaType')} className="w-full border rounded-lg px-3 py-2 text-sm">
                {SEA_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
          )}

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-sm font-medium text-slate-700 mb-1 block">Weight (kg)</label>
              <input type="number" value={form.weight} onChange={set('weight')} placeholder="0" className="w-full border rounded-lg px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 mb-1 block">Volume (CBM)</label>
              <input type="number" value={form.volume} onChange={set('volume')} placeholder="0" className="w-full border rounded-lg px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 mb-1 block">Qty / Units</label>
              <input type="number" value={form.quantity} onChange={set('quantity')} min="1" className="w-full border rounded-lg px-3 py-2 text-sm" />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700 mb-1 block">Incoterms</label>
            <select value={form.incoterm} onChange={set('incoterm')} className="w-full border rounded-lg px-3 py-2 text-sm">
              {INCOTERMS.map((i) => <option key={i}>{i}</option>)}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <input type="checkbox" id="ins" checked={form.includeInsurance} onChange={toggleCheck('includeInsurance')} className="rounded" />
            <label htmlFor="ins" className="text-sm text-slate-700">Include Cargo Insurance</label>
          </div>

          {form.includeInsurance && (
            <div>
              <label className="text-sm font-medium text-slate-700 mb-1 block">Cargo Value (USD)</label>
              <input type="number" value={form.cargoValue} onChange={set('cargoValue')} placeholder="0" className="w-full border rounded-lg px-3 py-2 text-sm" />
            </div>
          )}

          <button onClick={calculate} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2">
            <Calculator className="w-5 h-5" />
            Calculate Rate
          </button>
        </div>

        {/* Results */}
        <div>
          {result ? (
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h2 className="font-bold text-slate-800 text-lg border-b pb-2 mb-4">Rate Estimate</h2>

              <div className="bg-blue-50 rounded-lg p-4 mb-4">
                <p className="text-sm text-blue-600 font-medium">{mode === 'air' ? 'Chargeable Weight' : 'Chargeable Weight'}</p>
                <p className="text-2xl font-bold text-blue-700">{result.chargeableWeight} kg</p>
                <p className="text-xs text-blue-500 mt-1">Transit time: {result.transit}</p>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm py-1">
                  <span className="text-slate-600">Base Freight Rate</span>
                  <span className="font-medium">{result.currency} {result.base.toLocaleString()}</span>
                </div>
                {result.surcharges.map((s) => (
                  <div key={s.name} className="flex justify-between text-sm py-1 border-t border-dashed">
                    <span className="text-slate-500">{s.name}</span>
                    <span className="text-slate-600">{result.currency} {s.amount.toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="border-t-2 border-slate-900 pt-3 flex justify-between items-center">
                <span className="font-bold text-slate-900 text-lg">Total Estimate</span>
                <span className="font-bold text-2xl text-blue-600">{result.currency} {result.total.toLocaleString()}</span>
              </div>

              <p className="text-xs text-slate-400 mt-3">
                * Indicative rates only. Actual rates depend on carrier, availability and market conditions. Contact carriers for firm quotes.
              </p>

              <div className="flex gap-2 mt-4">
                <button onClick={() => setResult(null)} className="flex-1 flex items-center justify-center gap-1 border border-slate-200 text-slate-600 py-2 rounded-lg text-sm hover:bg-slate-50">
                  <RefreshCw className="w-4 h-4" /> Reset
                </button>
                <button className="flex-1 flex items-center justify-center gap-1 bg-emerald-600 text-white py-2 rounded-lg text-sm hover:bg-emerald-700">
                  <Download className="w-4 h-4" /> Save Quote
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-slate-100 rounded-xl p-6 h-full flex items-center justify-center text-center">
              <div>
                <Calculator className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-400 font-medium">Fill in shipment details and click</p>
                <p className="text-slate-400">"Calculate Rate" to see the estimate</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Info tables */}
      <div className="mt-8 grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-5 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-3">Standard Surcharges ({modes.find(m2 => m2.id === mode)?.label})</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 text-xs border-b">
                <th className="pb-2">Surcharge</th>
                <th className="pb-2 text-right">Typical %</th>
              </tr>
            </thead>
            <tbody>
              {SURCHARGES[mode].map((s) => (
                <tr key={s.name} className="border-b border-dashed last:border-0">
                  <td className="py-1.5">{s.name}</td>
                  <td className="py-1.5 text-right">{s.pct > 0 ? `${s.pct}%` : 'Fixed'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-3">Transit Times</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 text-xs border-b">
                <th className="pb-2">Route</th>
                <th className="pb-2 text-right">Transit</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(TRANSIT[mode]).map(([route, time]) => (
                <tr key={route} className="border-b border-dashed last:border-0">
                  <td className="py-1.5">{route}</td>
                  <td className="py-1.5 text-right text-blue-600 font-medium">{time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
