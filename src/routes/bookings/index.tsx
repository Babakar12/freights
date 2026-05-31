import { createFileRoute, Link } from '@tanstack/react-router'
import { Calendar, Plus, ChevronLeft, ChevronRight, Package, Truck, Check, Clock, X } from 'lucide-react'

export const Route = createFileRoute('/bookings')({
  component: BookingsPage,
})

const TODAY = new Date()
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

const SAMPLE_BOOKINGS = [
  { id: 'BK-2024-001', ref: 'BK-2024-001', mode: 'sea', carrier: 'Hapag-Lloyd', origin: 'Hamburg', destination: 'Rotterdam', departure: '2026-06-10', arrival: '2026-06-11', cargo: 'Steel Scrap 500MT', status: 'confirmed', cost: 'USD 3,500' },
  { id: 'BK-2024-002', ref: 'BK-2024-002', mode: 'road', carrier: 'DB Schenker', origin: 'Duisburg', destination: 'Warsaw', departure: '2026-06-15', arrival: '2026-06-16', cargo: 'Palletised Goods 24T', status: 'in_transit', cost: 'EUR 1,200' },
  { id: 'BK-2024-003', ref: 'BK-2024-003', mode: 'air', carrier: 'Lufthansa Cargo', origin: 'Frankfurt', destination: 'Singapore', departure: '2026-06-20', arrival: '2026-06-21', cargo: 'Pharma 850kg', status: 'pending', cost: 'USD 8,400' },
  { id: 'BK-2024-004', ref: 'BK-2024-004', mode: 'sea', carrier: 'CMA CGM', origin: 'Marseille', destination: 'Alexandria', departure: '2026-06-25', arrival: '2026-07-01', cargo: 'Bauxite 5,000MT', status: 'confirmed', cost: 'USD 42,000' },
  { id: 'BK-2024-005', ref: 'BK-2024-005', mode: 'rail', carrier: 'PCC Intermodal', origin: 'Warsaw', destination: 'Vienna', departure: '2026-07-05', arrival: '2026-07-07', cargo: 'Limestone 2,000MT', status: 'pending', cost: 'EUR 18,000' },
]

const statusConfig: Record<string, { color: string; label: string; icon: any }> = {
  confirmed: { color: 'bg-emerald-100 text-emerald-700', label: 'Confirmed', icon: Check },
  in_transit: { color: 'bg-blue-100 text-blue-700', label: 'In Transit', icon: Truck },
  pending: { color: 'bg-amber-100 text-amber-700', label: 'Pending', icon: Clock },
  delivered: { color: 'bg-slate-100 text-slate-600', label: 'Delivered', icon: Check },
  cancelled: { color: 'bg-red-100 text-red-700', label: 'Cancelled', icon: X },
}

const modeColors: Record<string, string> = { sea: 'text-blue-600', air: 'text-sky-600', road: 'text-amber-600', rail: 'text-emerald-600' }

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate()
}

function BookingsPage() {
  const year = TODAY.getFullYear()
  const month = TODAY.getMonth()
  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = new Date(year, month, 1).getDay()

  const bookingDays = new Set(SAMPLE_BOOKINGS.map((b) => new Date(b.departure).getDate()))

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2 mb-2">
            <Calendar className="w-8 h-8 text-blue-600" /> Bookings & Schedule
          </h1>
          <p className="text-slate-500">Manage all your shipment bookings and track status in real time</p>
        </div>
        <Link to="/auth/signup" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
          <Plus className="w-4 h-4" /> New Booking
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Bookings', value: '5', color: 'blue' },
          { label: 'Confirmed', value: '2', color: 'emerald' },
          { label: 'In Transit', value: '1', color: 'sky' },
          { label: 'Pending', value: '2', color: 'amber' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl p-5 shadow-sm text-center">
            <p className={`text-3xl font-bold text-${s.color}-600`}>{s.value}</p>
            <p className="text-sm text-slate-500">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="bg-white rounded-xl p-5 shadow-sm lg:col-span-1">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-800">{MONTH_NAMES[month]} {year}</h3>
            <div className="flex gap-1">
              <button className="p-1 hover:bg-slate-100 rounded"><ChevronLeft className="w-4 h-4" /></button>
              <button className="p-1 hover:bg-slate-100 rounded"><ChevronRight className="w-4 h-4" /></button>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1 mb-2">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
              <div key={d} className="text-center text-xs font-medium text-slate-400 py-1">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: firstDay }, (_, i) => <div key={`empty-${i}`} />)}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const day = i + 1
              const isToday = day === TODAY.getDate()
              const hasBooking = bookingDays.has(day)
              return (
                <div key={day} className={`text-center text-sm py-1.5 rounded-lg cursor-pointer relative ${isToday ? 'bg-blue-600 text-white font-bold' : hasBooking ? 'bg-blue-50 text-blue-700 font-medium' : 'hover:bg-slate-50 text-slate-600'}`}>
                  {day}
                  {hasBooking && !isToday && <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-blue-500 rounded-full" />}
                </div>
              )
            })}
          </div>
          <div className="mt-4 flex items-center gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-blue-600 inline-block" /> Today</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-blue-50 border border-blue-200 inline-block" /> Booking</span>
          </div>
        </div>

        {/* Bookings list */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-bold text-slate-800 text-lg">Upcoming Shipments</h3>
          {SAMPLE_BOOKINGS.map((booking) => {
            const status = statusConfig[booking.status]
            const StatusIcon = status.icon
            return (
              <div key={booking.id} className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
                <div className="flex items-start justify-between flex-wrap gap-2 mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-bold text-slate-700">{booking.ref}</span>
                      <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${status.color}`}>
                        <StatusIcon className="w-3 h-3" /> {status.label}
                      </span>
                    </div>
                    <p className={`text-sm font-medium ${modeColors[booking.mode]} mt-0.5`}>{booking.mode.toUpperCase()} · {booking.carrier}</p>
                  </div>
                  <span className="font-bold text-slate-900">{booking.cost}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm text-slate-600">
                  <div>
                    <p className="text-xs text-slate-400">Origin</p>
                    <p className="font-medium">{booking.origin}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Destination</p>
                    <p className="font-medium">{booking.destination}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Departure</p>
                    <p className="font-medium">{booking.departure}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">ETA</p>
                    <p className="font-medium">{booking.arrival}</p>
                  </div>
                </div>
                <div className="mt-2 pt-2 border-t border-dashed flex items-center gap-2 text-xs text-slate-500">
                  <Package className="w-3.5 h-3.5" />
                  {booking.cargo}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
        <h3 className="font-bold text-blue-900 mb-2">Manage Your Bookings</h3>
        <p className="text-blue-700 text-sm mb-4">Sign in to create, track and manage all your shipment bookings in one place.</p>
        <Link to="/auth/signup" className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700">
          <Calendar className="w-4 h-4" /> Get Started Free
        </Link>
      </div>
    </div>
  )
}
