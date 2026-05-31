import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Fuel, Ship, Truck, Plane, RefreshCw } from 'lucide-react'

export const Route = createFileRoute('/calculators/fuel')({
  component: FuelCalculator,
})

type VehicleType = 'hfo' | 'mgo' | 'vlsfo' | 'truck_diesel' | 'reefer_diesel' | 'jet_a1'

const FUEL_TYPES: Array<{ id: VehicleType; label: string; price: number; unit: string; icon: any }> = [
  { id: 'hfo', label: 'Heavy Fuel Oil (HFO 380)', price: 480, unit: 'USD/MT', icon: Ship },
  { id: 'mgo', label: 'Marine Gas Oil (MGO DMA)', price: 720, unit: 'USD/MT', icon: Ship },
  { id: 'vlsfo', label: 'Very Low Sulphur FO (VLSFO)', price: 640, unit: 'USD/MT', icon: Ship },
  { id: 'truck_diesel', label: 'Road Diesel (EU)', price: 1.45, unit: 'EUR/litre', icon: Truck },
  { id: 'reefer_diesel', label: 'Reefer Diesel', price: 1.55, unit: 'EUR/litre', icon: Truck },
  { id: 'jet_a1', label: 'Jet Fuel (Jet A-1)', price: 0.88, unit: 'USD/litre', icon: Plane },
]

const VESSEL_TYPES = [
  { name: 'Handysize Bulk (28,000 DWT)', consumption: 22 },
  { name: 'Handymax Bulk (45,000 DWT)', consumption: 28 },
  { name: 'Supramax Bulk (55,000 DWT)', consumption: 32 },
  { name: 'Panamax Bulk (75,000 DWT)', consumption: 38 },
  { name: 'Capesize Bulk (180,000 DWT)', consumption: 55 },
  { name: 'VLCC Tanker (300,000 DWT)', consumption: 85 },
  { name: 'Aframax Tanker (100,000 DWT)', consumption: 50 },
  { name: 'Container (1,500 TEU)', consumption: 40 },
  { name: 'Container (5,000 TEU)', consumption: 90 },
  { name: 'General Cargo (8,000 DWT)', consumption: 18 },
]

function FuelCalculator() {
  const [tab, setTab] = useState<'sea' | 'road' | 'air'>('sea')
  const [sea, setSea] = useState({ fuelType: 'vlsfo', vesselType: VESSEL_TYPES[0].name, consumption: '32', distance: '', days: '', portDays: '', portConsumption: '5', price: '640' })
  const [road, setRoad] = useState({ distance: '', consumption: '30', price: '1.45', vehicle: 'Euro 6 Truck (40t)', loads: '1' })
  const [air, setAir] = useState({ distance: '', consumption: '8', price: '0.88', type: 'Narrow Body (A320)', cargo: '' })
  const [result, setResult] = useState<any>(null)

  const setSeaField = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const val = e.target.value
    if (k === 'vesselType') {
      const found = VESSEL_TYPES.find(v => v.name === val)
      setSea((s) => ({ ...s, vesselType: val, consumption: found ? String(found.consumption) : s.consumption }))
    } else {
      setSea((s) => ({ ...s, [k]: val }))
    }
    if (k === 'fuelType') {
      const ft = FUEL_TYPES.find(f => f.id === val)
      if (ft) setSea((s) => ({ ...s, fuelType: val, price: String(ft.price) }))
    }
  }
  const setRoadField = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setRoad((s) => ({ ...s, [k]: e.target.value }))
  const setAirField = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setAir((s) => ({ ...s, [k]: e.target.value }))

  const calcSea = () => {
    const cons = parseFloat(sea.consumption) || 0
    const dist = parseFloat(sea.distance) || 0
    const days = parseFloat(sea.days) || (dist / (14 * 24))
    const portDays = parseFloat(sea.portDays) || 0
    const portCons = parseFloat(sea.portConsumption) || 5
    const price = parseFloat(sea.price) || 0
    const seaCons = cons * days
    const portConsTotal = portCons * portDays
    const total = (seaCons + portConsTotal) * price
    setResult({ type: 'sea', seaFuel: Math.round(seaCons), portFuel: Math.round(portConsTotal), totalTons: Math.round(seaCons + portConsTotal), totalCost: Math.round(total), unit: 'MT', currency: 'USD', days: Math.round(days * 10) / 10 })
  }

  const calcRoad = () => {
    const dist = parseFloat(road.distance) || 0
    const cons = parseFloat(road.consumption) || 30
    const price = parseFloat(road.price) || 1.45
    const loads = parseInt(road.loads) || 1
    const litres = (dist / 100) * cons
    const total = litres * price * loads
    setResult({ type: 'road', litres: Math.round(litres), totalCost: Math.round(total * 100) / 100, unit: 'litres', currency: 'EUR', loads })
  }

  const calcAir = () => {
    const dist = parseFloat(air.distance) || 0
    const cons = parseFloat(air.consumption) || 8
    const price = parseFloat(air.price) || 0.88
    const litres = dist * cons
    const total = litres * price
    setResult({ type: 'air', litres: Math.round(litres), totalCost: Math.round(total), unit: 'litres', currency: 'USD' })
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <Fuel className="w-10 h-10 text-amber-500 mx-auto mb-2" />
        <h1 className="text-3xl font-bold text-slate-900">Fuel Cost Calculator</h1>
        <p className="text-slate-500">Estimate bunker, road and jet fuel costs for your transport operations</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {[{ id: 'sea', label: 'Sea / Bunker', icon: Ship }, { id: 'road', label: 'Road Transport', icon: Truck }, { id: 'air', label: 'Air Transport', icon: Plane }].map((t) => (
          <button key={t.id} onClick={() => { setTab(t.id as any); setResult(null) }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all ${tab === t.id ? 'bg-amber-500 text-white' : 'bg-white text-slate-600 border hover:border-amber-300'}`}>
            <t.icon className="w-4 h-4" /> {t.label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm space-y-4">
          {tab === 'sea' && (
            <>
              <h2 className="font-bold text-lg border-b pb-2">Bunker Cost Calculator</h2>
              <div>
                <label className="text-sm font-medium text-slate-700 mb-1 block">Vessel Type</label>
                <select value={sea.vesselType} onChange={setSeaField('vesselType')} className="w-full border rounded-lg px-3 py-2 text-sm">
                  {VESSEL_TYPES.map((v) => <option key={v.name}>{v.name}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 mb-1 block">Fuel Type</label>
                <select value={sea.fuelType} onChange={setSeaField('fuelType')} className="w-full border rounded-lg px-3 py-2 text-sm">
                  {FUEL_TYPES.filter(f => f.icon === Ship).map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1 block">Consumption (MT/day)</label>
                  <input type="number" value={sea.consumption} onChange={setSeaField('consumption')} className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1 block">Fuel Price ({FUEL_TYPES.find(f => f.id === sea.fuelType)?.unit})</label>
                  <input type="number" value={sea.price} onChange={setSeaField('price')} className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1 block">Distance (nm)</label>
                  <input type="number" value={sea.distance} onChange={setSeaField('distance')} placeholder="0" className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1 block">Sea Days (auto)</label>
                  <input type="number" value={sea.days} onChange={setSeaField('days')} placeholder="auto from distance" className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1 block">Port Days</label>
                  <input type="number" value={sea.portDays} onChange={setSeaField('portDays')} placeholder="0" className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1 block">Port Cons. (MT/day)</label>
                  <input type="number" value={sea.portConsumption} onChange={setSeaField('portConsumption')} className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
              </div>
              <button onClick={calcSea} className="w-full bg-amber-500 hover:bg-amber-600 text-white py-3 rounded-lg font-semibold">Calculate Bunker Cost</button>
            </>
          )}

          {tab === 'road' && (
            <>
              <h2 className="font-bold text-lg border-b pb-2">Road Fuel Calculator</h2>
              <div>
                <label className="text-sm font-medium text-slate-700 mb-1 block">Vehicle Type</label>
                <select value={road.vehicle} onChange={setRoadField('vehicle')} className="w-full border rounded-lg px-3 py-2 text-sm">
                  {['Euro 6 Truck (40t)', 'Euro 5 Truck (40t)', 'Rigid Truck (20t)', 'Van/Sprinter', 'Refrigerated Truck'].map((v) => <option key={v}>{v}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1 block">Distance (km)</label>
                  <input type="number" value={road.distance} onChange={setRoadField('distance')} placeholder="0" className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1 block">Consumption (L/100km)</label>
                  <input type="number" value={road.consumption} onChange={setRoadField('consumption')} className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1 block">Diesel Price (EUR/litre)</label>
                  <input type="number" step="0.01" value={road.price} onChange={setRoadField('price')} className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1 block">Number of Trips</label>
                  <input type="number" value={road.loads} onChange={setRoadField('loads')} min="1" className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
              </div>
              <button onClick={calcRoad} className="w-full bg-amber-500 hover:bg-amber-600 text-white py-3 rounded-lg font-semibold">Calculate Fuel Cost</button>
            </>
          )}

          {tab === 'air' && (
            <>
              <h2 className="font-bold text-lg border-b pb-2">Air Fuel Calculator</h2>
              <div>
                <label className="text-sm font-medium text-slate-700 mb-1 block">Aircraft Type</label>
                <select value={air.type} onChange={setAirField('type')} className="w-full border rounded-lg px-3 py-2 text-sm">
                  {['Narrow Body (A320)', 'Wide Body (A330)', 'Wide Body (B777F)', 'Freighter (B747-8F)', 'Turboprop Freighter'].map((v) => <option key={v}>{v}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1 block">Distance (km)</label>
                  <input type="number" value={air.distance} onChange={setAirField('distance')} placeholder="0" className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1 block">Fuel Burn (L/km)</label>
                  <input type="number" step="0.1" value={air.consumption} onChange={setAirField('consumption')} className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 mb-1 block">Jet A-1 Price (USD/litre)</label>
                <input type="number" step="0.01" value={air.price} onChange={setAirField('price')} className="w-full border rounded-lg px-3 py-2 text-sm" />
              </div>
              <button onClick={calcAir} className="w-full bg-amber-500 hover:bg-amber-600 text-white py-3 rounded-lg font-semibold">Calculate Fuel Cost</button>
            </>
          )}
        </div>

        {/* Results */}
        <div>
          {result ? (
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h2 className="font-bold text-lg border-b pb-2 mb-4">Fuel Cost Breakdown</h2>
              {result.type === 'sea' && (
                <div className="space-y-3">
                  <div className="bg-amber-50 rounded-lg p-4 grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-xs text-amber-600">Sea Passage</p>
                      <p className="text-xl font-bold">{result.seaFuel} MT</p>
                      <p className="text-xs text-amber-500">{result.days} days</p>
                    </div>
                    <div>
                      <p className="text-xs text-amber-600">Port Consumption</p>
                      <p className="text-xl font-bold">{result.portFuel} MT</p>
                    </div>
                  </div>
                  <div className="flex justify-between py-2 border-b"><span>Total Bunker</span><span className="font-bold">{result.totalTons} MT</span></div>
                  <div className="flex justify-between py-2 text-xl font-bold text-amber-600"><span>Total Bunker Cost</span><span>USD {result.totalCost.toLocaleString()}</span></div>
                </div>
              )}
              {result.type === 'road' && (
                <div className="space-y-3">
                  <div className="bg-amber-50 rounded-lg p-4">
                    <p className="text-xs text-amber-600">Total Fuel Required</p>
                    <p className="text-2xl font-bold">{result.litres.toLocaleString()} litres</p>
                    {result.loads > 1 && <p className="text-xs text-amber-500">({Math.round(result.litres / result.loads)} L per trip × {result.loads} trips)</p>}
                  </div>
                  <div className="flex justify-between py-2 text-xl font-bold text-amber-600"><span>Total Fuel Cost</span><span>EUR {result.totalCost.toFixed(2)}</span></div>
                </div>
              )}
              {result.type === 'air' && (
                <div className="space-y-3">
                  <div className="bg-amber-50 rounded-lg p-4">
                    <p className="text-xs text-amber-600">Total Fuel Required</p>
                    <p className="text-2xl font-bold">{result.litres.toLocaleString()} litres</p>
                  </div>
                  <div className="flex justify-between py-2 text-xl font-bold text-amber-600"><span>Total Fuel Cost</span><span>USD {result.totalCost.toLocaleString()}</span></div>
                </div>
              )}
              <button onClick={() => setResult(null)} className="mt-4 w-full flex items-center justify-center gap-2 border py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50">
                <RefreshCw className="w-4 h-4" /> Recalculate
              </button>
            </div>
          ) : (
            <div className="bg-slate-50 rounded-xl p-8 h-full flex items-center justify-center text-center">
              <div>
                <Fuel className="w-12 h-12 text-slate-200 mx-auto mb-3" />
                <p className="text-slate-400">Enter details and calculate to see results</p>
              </div>
            </div>
          )}

          {/* Current prices reference */}
          <div className="bg-white rounded-xl p-5 shadow-sm mt-4">
            <h3 className="font-bold text-slate-800 mb-3 text-sm">Reference Fuel Prices (Market)</h3>
            <div className="space-y-1.5">
              {FUEL_TYPES.map((f) => (
                <div key={f.id} className="flex justify-between text-xs">
                  <span className="text-slate-600">{f.label}</span>
                  <span className="font-medium text-amber-600">{f.price} {f.unit}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400 mt-2">* Indicative prices. Verify with bunker suppliers and fuel stations.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
