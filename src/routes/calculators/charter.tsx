import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Anchor, RefreshCw, Info } from 'lucide-react'

export const Route = createFileRoute('/calculators/charter')({
  component: CharterCalculators,
})

type CalcType = 'voyage' | 'tce' | 'demurrage' | 'deadfreight' | 'worldscale' | 'hire'

const CALC_TYPES: Array<{ id: CalcType; label: string; desc: string }> = [
  { id: 'voyage', label: 'Voyage Estimator', desc: 'P&L for voyage charter' },
  { id: 'tce', label: 'TCE Calculator', desc: 'Time Charter Equivalent' },
  { id: 'demurrage', label: 'Demurrage / Despatch', desc: 'Laytime calculations' },
  { id: 'deadfreight', label: 'Deadfreight', desc: 'Shortfall calculations' },
  { id: 'worldscale', label: 'Worldscale Rate', desc: 'Tanker flat rate converter' },
  { id: 'hire', label: 'Hire Statement', desc: 'Time charter hire calculator' },
]

function CharterCalculators() {
  const [active, setActive] = useState<CalcType>('voyage')
  const [result, setResult] = useState<any>(null)

  // Voyage estimator state
  const [voyage, setVoyage] = useState({ freight: '', quantity: '', loadport: 'Hamburg', disch: 'Rotterdam', distance: '450', speed: '14', seaCons: '32', portCons: '5', portDays: '3', bunkerPrice: '640', opex: '8500', portCosts: '35000', misc: '5000', currency: 'USD' })
  // TCE state
  const [tce, setTce] = useState({ grossFreight: '', cargoQty: '', voyDays: '', portCosts: '', bunkerCost: '', misc: '' })
  // Demurrage state
  const [dem, setDem] = useState({ laytime: '72', usedTime: '', demRate: '8000', desRate: '4000', currency: 'USD' })
  // Deadfreight state
  const [dead, setDead] = useState({ contracted: '', loaded: '', freightRate: '', currency: 'USD' })
  // Worldscale state
  const [ws, setWs] = useState({ flatRate: '18.50', wsPoints: '100', cargo: '80000' })
  // Hire state
  const [hire, setHire] = useState({ hireRate: '15000', days: '', addressComm: '3.75', brokerComm: '1.25', currency: 'USD' })

  const set = (setter: any, k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setter((s: any) => ({ ...s, [k]: e.target.value }))

  const calcVoyage = () => {
    const fr = parseFloat(voyage.freight) || 0
    const qty = parseFloat(voyage.quantity) || 0
    const dist = parseFloat(voyage.distance) || 0
    const speed = parseFloat(voyage.speed) || 14
    const seaCons = parseFloat(voyage.seaCons) || 32
    const portCons = parseFloat(voyage.portCons) || 5
    const portDays = parseFloat(voyage.portDays) || 3
    const bunker = parseFloat(voyage.bunkerPrice) || 640
    const opex = parseFloat(voyage.opex) || 8500
    const portCosts = parseFloat(voyage.portCosts) || 35000
    const misc = parseFloat(voyage.misc) || 5000

    const seaDays = dist / (speed * 24)
    const totalDays = seaDays + portDays
    const seaBunker = seaCons * seaDays * bunker
    const portBunker = portCons * portDays * bunker
    const totalBunker = seaBunker + portBunker
    const totalOpex = opex * totalDays
    const grossFreight = fr * qty
    const totalCosts = totalBunker + totalOpex + portCosts + misc
    const netProfit = grossFreight - totalCosts
    const tceVal = netProfit / totalDays

    setResult({
      type: 'voyage', grossFreight: Math.round(grossFreight), totalBunker: Math.round(totalBunker),
      totalOpex: Math.round(totalOpex), portCosts, misc, totalCosts: Math.round(totalCosts),
      netProfit: Math.round(netProfit), tce: Math.round(tceVal), seaDays: Math.round(seaDays * 10) / 10, totalDays: Math.round(totalDays * 10) / 10, currency: voyage.currency
    })
  }

  const calcTCE = () => {
    const gf = parseFloat(tce.grossFreight) || 0
    const days = parseFloat(tce.voyDays) || 1
    const pc = parseFloat(tce.portCosts) || 0
    const bc = parseFloat(tce.bunkerCost) || 0
    const misc = parseFloat(tce.misc) || 0
    const net = gf - pc - bc - misc
    const tceVal = net / days
    setResult({ type: 'tce', grossFreight: gf, portCosts: pc, bunkerCost: bc, misc, net: Math.round(net), tce: Math.round(tceVal), days })
  }

  const calcDem = () => {
    const laytime = parseFloat(dem.laytime) || 72
    const used = parseFloat(dem.usedTime) || 0
    const demRate = parseFloat(dem.demRate) || 8000
    const desRate = parseFloat(dem.desRate) || 4000
    const diff = used - laytime
    if (diff > 0) {
      const demAmount = (diff / 24) * demRate
      setResult({ type: 'demurrage', outcome: 'demurrage', amount: Math.round(demAmount), diff: diff.toFixed(1), rate: demRate, currency: dem.currency })
    } else {
      const desAmount = (Math.abs(diff) / 24) * desRate
      setResult({ type: 'demurrage', outcome: 'despatch', amount: Math.round(desAmount), diff: Math.abs(diff).toFixed(1), rate: desRate, currency: dem.currency })
    }
  }

  const calcDead = () => {
    const contracted = parseFloat(dead.contracted) || 0
    const loaded = parseFloat(dead.loaded) || 0
    const rate = parseFloat(dead.freightRate) || 0
    const shortfall = Math.max(0, contracted - loaded)
    const amount = shortfall * rate
    setResult({ type: 'deadfreight', contracted, loaded, shortfall, amount: Math.round(amount), currency: dead.currency })
  }

  const calcWS = () => {
    const flatRate = parseFloat(ws.flatRate) || 0
    const wsPoints = parseFloat(ws.wsPoints) || 100
    const cargo = parseFloat(ws.cargo) || 0
    const dollarPerMT = flatRate * (wsPoints / 100)
    const totalFreight = dollarPerMT * cargo
    setResult({ type: 'worldscale', dollarPerMT: Math.round(dollarPerMT * 100) / 100, totalFreight: Math.round(totalFreight), wsPoints, flatRate, cargo })
  }

  const calcHire = () => {
    const rate = parseFloat(hire.hireRate) || 0
    const days = parseFloat(hire.days) || 0
    const address = parseFloat(hire.addressComm) / 100
    const broker = parseFloat(hire.brokerComm) / 100
    const grossHire = rate * days
    const addressDeduction = grossHire * address
    const brokerDeduction = grossHire * broker
    const netHire = grossHire - addressDeduction - brokerDeduction
    setResult({ type: 'hire', grossHire: Math.round(grossHire), addressDeduction: Math.round(addressDeduction), brokerDeduction: Math.round(brokerDeduction), netHire: Math.round(netHire), days, currency: hire.currency })
  }

  const runCalc = () => {
    setResult(null)
    if (active === 'voyage') calcVoyage()
    else if (active === 'tce') calcTCE()
    else if (active === 'demurrage') calcDem()
    else if (active === 'deadfreight') calcDead()
    else if (active === 'worldscale') calcWS()
    else if (active === 'hire') calcHire()
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <Anchor className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
        <h1 className="text-3xl font-bold text-slate-900">Ship Charter Calculators</h1>
        <p className="text-slate-500">Professional tools for shipbrokers, charterers and ship operators</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            {CALC_TYPES.map((c) => (
              <button key={c.id} onClick={() => { setActive(c.id); setResult(null) }}
                className={`w-full text-left px-4 py-3 border-b last:border-0 transition-colors ${active === c.id ? 'bg-emerald-50 border-l-4 border-l-emerald-500' : 'hover:bg-slate-50'}`}>
                <p className="font-medium text-sm text-slate-800">{c.label}</p>
                <p className="text-xs text-slate-400">{c.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Calculator */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm space-y-4">
          {active === 'voyage' && (
            <>
              <h2 className="font-bold text-lg border-b pb-2">Voyage Estimator (P&L)</h2>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">Freight Rate (USD/MT)</label>
                  <input type="number" value={voyage.freight} onChange={set(setVoyage, 'freight')} placeholder="0" className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">Cargo Quantity (MT)</label>
                  <input type="number" value={voyage.quantity} onChange={set(setVoyage, 'quantity')} placeholder="0" className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">Distance (nm)</label>
                  <input type="number" value={voyage.distance} onChange={set(setVoyage, 'distance')} className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">Speed (knots)</label>
                  <input type="number" value={voyage.speed} onChange={set(setVoyage, 'speed')} className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">Sea Consumption (MT/day)</label>
                  <input type="number" value={voyage.seaCons} onChange={set(setVoyage, 'seaCons')} className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">Port Consumption (MT/day)</label>
                  <input type="number" value={voyage.portCons} onChange={set(setVoyage, 'portCons')} className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">Port Days (total)</label>
                  <input type="number" value={voyage.portDays} onChange={set(setVoyage, 'portDays')} className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">Bunker Price (USD/MT)</label>
                  <input type="number" value={voyage.bunkerPrice} onChange={set(setVoyage, 'bunkerPrice')} className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">Daily OPEX (USD/day)</label>
                  <input type="number" value={voyage.opex} onChange={set(setVoyage, 'opex')} className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">Port Costs (USD)</label>
                  <input type="number" value={voyage.portCosts} onChange={set(setVoyage, 'portCosts')} className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">Misc Costs (USD)</label>
                  <input type="number" value={voyage.misc} onChange={set(setVoyage, 'misc')} className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
              </div>
            </>
          )}

          {active === 'tce' && (
            <>
              <h2 className="font-bold text-lg border-b pb-2">Time Charter Equivalent (TCE)</h2>
              <p className="text-xs text-slate-500 bg-blue-50 rounded p-2">TCE = (Gross Freight − Port Costs − Bunker Cost − Misc) ÷ Voyage Days</p>
              {[['Gross Freight (USD)', 'grossFreight'], ['Voyage Days', 'voyDays'], ['Port Costs (USD)', 'portCosts'], ['Bunker Cost (USD)', 'bunkerCost'], ['Miscellaneous Costs (USD)', 'misc']].map(([label, key]) => (
                <div key={key}>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">{label}</label>
                  <input type="number" value={(tce as any)[key]} onChange={set(setTce, key)} placeholder="0" className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
              ))}
            </>
          )}

          {active === 'demurrage' && (
            <>
              <h2 className="font-bold text-lg border-b pb-2">Demurrage / Despatch Calculator</h2>
              <p className="text-xs text-slate-500 bg-blue-50 rounded p-2">Demurrage is owed when used time exceeds allowed laytime. Despatch is paid when vessel finishes early.</p>
              {[['Allowed Laytime (hours)', 'laytime', dem, setDem], ['Actual Used Time (hours)', 'usedTime', dem, setDem], ['Demurrage Rate (USD/day)', 'demRate', dem, setDem], ['Despatch Rate (USD/day)', 'desRate', dem, setDem]].map(([label, key, state, setter]: any) => (
                <div key={key}>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">{label}</label>
                  <input type="number" value={state[key]} onChange={set(setter, key)} placeholder="0" className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
              ))}
            </>
          )}

          {active === 'deadfreight' && (
            <>
              <h2 className="font-bold text-lg border-b pb-2">Deadfreight Calculator</h2>
              <p className="text-xs text-slate-500 bg-blue-50 rounded p-2">Deadfreight is charged when shipper delivers less cargo than contracted.</p>
              {[['Contracted Quantity (MT)', 'contracted'], ['Actual Loaded (MT)', 'loaded'], ['Freight Rate (USD/MT)', 'freightRate']].map(([label, key]) => (
                <div key={key}>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">{label}</label>
                  <input type="number" value={(dead as any)[key]} onChange={set(setDead, key)} placeholder="0" className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
              ))}
            </>
          )}

          {active === 'worldscale' && (
            <>
              <h2 className="font-bold text-lg border-b pb-2">Worldscale Rate Converter</h2>
              <p className="text-xs text-slate-500 bg-blue-50 rounded p-2">Convert between Worldscale points and USD per MT for tanker chartering.</p>
              {[['Flat Rate (USD/MT)', 'flatRate', ws, setWs], ['WS Points', 'wsPoints', ws, setWs], ['Cargo Quantity (MT)', 'cargo', ws, setWs]].map(([label, key, state, setter]: any) => (
                <div key={key}>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">{label}</label>
                  <input type="number" value={state[key]} onChange={set(setter, key)} className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
              ))}
            </>
          )}

          {active === 'hire' && (
            <>
              <h2 className="font-bold text-lg border-b pb-2">Time Charter Hire Statement</h2>
              {[['Daily Hire Rate (USD/day)', 'hireRate', hire, setHire], ['Number of Hire Days', 'days', hire, setHire], ['Address Commission (%)', 'addressComm', hire, setHire], ['Broker Commission (%)', 'brokerComm', hire, setHire]].map(([label, key, state, setter]: any) => (
                <div key={key}>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">{label}</label>
                  <input type="number" step="0.01" value={state[key]} onChange={set(setter, key)} className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
              ))}
            </>
          )}

          <button onClick={runCalc} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2">
            <Anchor className="w-5 h-5" /> Calculate
          </button>
        </div>

        {/* Results */}
        <div className="lg:col-span-1">
          {result ? (
            <div className="bg-white rounded-xl p-5 shadow-sm">
              <h3 className="font-bold text-slate-800 mb-3 border-b pb-2 text-sm">Results</h3>
              {result.type === 'voyage' && (
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between py-1 border-b"><span className="text-slate-500">Voyage Days</span><span className="font-medium">{result.totalDays}</span></div>
                  <div className="flex justify-between py-1 border-b"><span className="text-slate-500">Gross Freight</span><span>USD {result.grossFreight.toLocaleString()}</span></div>
                  <div className="flex justify-between py-1 border-b"><span className="text-slate-500">Bunker Cost</span><span className="text-red-500">−USD {result.totalBunker.toLocaleString()}</span></div>
                  <div className="flex justify-between py-1 border-b"><span className="text-slate-500">OPEX</span><span className="text-red-500">−USD {result.totalOpex.toLocaleString()}</span></div>
                  <div className="flex justify-between py-1 border-b"><span className="text-slate-500">Port Costs</span><span className="text-red-500">−USD {Number(result.portCosts).toLocaleString()}</span></div>
                  <div className="flex justify-between py-1 border-b"><span className="text-slate-500">Misc</span><span className="text-red-500">−USD {Number(result.misc).toLocaleString()}</span></div>
                  <div className={`flex justify-between py-2 font-bold text-lg ${result.netProfit >= 0 ? 'text-emerald-600' : 'text-red-600'}`}><span>Net Profit</span><span>USD {result.netProfit.toLocaleString()}</span></div>
                  <div className="bg-emerald-50 rounded p-2 text-center"><p className="text-xs text-emerald-600">TCE</p><p className="text-lg font-bold text-emerald-700">USD {result.tce.toLocaleString()}/day</p></div>
                </div>
              )}
              {result.type === 'tce' && (
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between py-1 border-b"><span className="text-slate-500">Gross Freight</span><span>USD {result.grossFreight.toLocaleString()}</span></div>
                  <div className="flex justify-between py-1 border-b"><span className="text-slate-500">Net Revenue</span><span>USD {result.net.toLocaleString()}</span></div>
                  <div className="bg-emerald-50 rounded p-3 text-center mt-2"><p className="text-xs text-emerald-600">TCE Rate</p><p className="text-2xl font-bold text-emerald-700">USD {result.tce.toLocaleString()}</p><p className="text-xs text-emerald-500">per day</p></div>
                </div>
              )}
              {result.type === 'demurrage' && (
                <div className="space-y-2 text-sm">
                  <div className={`bg-${result.outcome === 'demurrage' ? 'red' : 'emerald'}-50 rounded p-3 text-center`}>
                    <p className={`text-xs text-${result.outcome === 'demurrage' ? 'red' : 'emerald'}-600 font-medium uppercase`}>{result.outcome}</p>
                    <p className={`text-2xl font-bold text-${result.outcome === 'demurrage' ? 'red' : 'emerald'}-700`}>{result.currency} {result.amount.toLocaleString()}</p>
                    <p className="text-xs text-slate-400">{result.diff} hours × USD {result.rate}/day</p>
                  </div>
                </div>
              )}
              {result.type === 'deadfreight' && (
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between py-1 border-b"><span>Contracted</span><span>{result.contracted.toLocaleString()} MT</span></div>
                  <div className="flex justify-between py-1 border-b"><span>Loaded</span><span>{result.loaded.toLocaleString()} MT</span></div>
                  <div className="flex justify-between py-1 border-b text-red-500"><span>Shortfall</span><span>{result.shortfall.toLocaleString()} MT</span></div>
                  <div className="bg-red-50 rounded p-3 text-center mt-2"><p className="text-xs text-red-600">Deadfreight Owed</p><p className="text-2xl font-bold text-red-700">{result.currency} {result.amount.toLocaleString()}</p></div>
                </div>
              )}
              {result.type === 'worldscale' && (
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between py-1 border-b"><span>Flat Rate</span><span>USD {result.flatRate}/MT</span></div>
                  <div className="flex justify-between py-1 border-b"><span>WS Points</span><span>WS {result.wsPoints}</span></div>
                  <div className="bg-emerald-50 rounded p-3 text-center mt-2"><p className="text-xs text-emerald-600">Rate USD/MT</p><p className="text-2xl font-bold text-emerald-700">{result.dollarPerMT}</p><p className="text-xs text-slate-400">Total: USD {result.totalFreight.toLocaleString()}</p></div>
                </div>
              )}
              {result.type === 'hire' && (
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between py-1 border-b"><span>Gross Hire</span><span>USD {result.grossHire.toLocaleString()}</span></div>
                  <div className="flex justify-between py-1 border-b text-red-500"><span>Address Comm.</span><span>−USD {result.addressDeduction.toLocaleString()}</span></div>
                  <div className="flex justify-between py-1 border-b text-red-500"><span>Broker Comm.</span><span>−USD {result.brokerDeduction.toLocaleString()}</span></div>
                  <div className="bg-emerald-50 rounded p-3 text-center mt-2"><p className="text-xs text-emerald-600">Net Hire</p><p className="text-2xl font-bold text-emerald-700">USD {result.netHire.toLocaleString()}</p></div>
                </div>
              )}
              <button onClick={() => setResult(null)} className="mt-3 w-full flex items-center justify-center gap-1 border py-1.5 rounded text-xs text-slate-500 hover:bg-slate-50">
                <RefreshCw className="w-3 h-3" /> Reset
              </button>
            </div>
          ) : (
            <div className="bg-slate-50 rounded-xl p-5 text-center h-48 flex items-center justify-center">
              <div>
                <Info className="w-8 h-8 text-slate-200 mx-auto mb-2" />
                <p className="text-xs text-slate-400">Results will appear here</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
