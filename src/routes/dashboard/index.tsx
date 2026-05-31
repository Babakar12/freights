import { createFileRoute, Link } from '@tanstack/react-router'
import {
  BarChart3, Package, Truck, Calendar, TrendingUp, Ship, Users,
  Bell, Star, ArrowUpRight, ArrowDownRight, FileText, DollarSign,
} from 'lucide-react'
import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend,
} from 'chart.js'
import { useState, useEffect } from 'react'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

export const Route = createFileRoute('/dashboard')({
  component: Dashboard,
})

const STATS = [
  { label: 'Active Bookings', value: '5', change: '+2', trend: 'up', icon: Calendar, color: 'bg-blue-500' },
  { label: 'Cargo Listings', value: '3', change: '+1', trend: 'up', icon: Package, color: 'bg-violet-500' },
  { label: 'Matched Carriers', value: '12', change: '+4', trend: 'up', icon: Truck, color: 'bg-emerald-500' },
  { label: 'Total Spend (USD)', value: '$73,100', change: '-8%', trend: 'down', icon: DollarSign, color: 'bg-amber-500' },
]

const recentActivity = [
  { icon: Package, text: 'New cargo match found: Bauxite 25,000MT → Hapag-Lloyd', time: '2h ago', color: 'text-blue-600' },
  { icon: Calendar, text: 'Booking BK-2024-002 is now In Transit', time: '5h ago', color: 'text-emerald-600' },
  { icon: FileText, text: 'Quote saved: Sea freight Hamburg → Singapore', time: '1d ago', color: 'text-violet-600' },
  { icon: Users, text: 'New message from Euro Scrap BV re: Metal Scrap listing', time: '2d ago', color: 'text-amber-600' },
  { icon: Bell, text: 'Booking BK-2024-001 confirmed by Hapag-Lloyd', time: '3d ago', color: 'text-emerald-600' },
]

const shipmentData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [
    { label: 'Sea', data: [2, 3, 2, 4, 3, 5], backgroundColor: 'rgba(59,130,246,0.7)', borderRadius: 4 },
    { label: 'Road', data: [1, 2, 3, 2, 4, 2], backgroundColor: 'rgba(245,158,11,0.7)', borderRadius: 4 },
    { label: 'Air', data: [0, 1, 1, 0, 1, 1], backgroundColor: 'rgba(14,165,233,0.7)', borderRadius: 4 },
  ],
}

function Dashboard() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
            <BarChart3 className="w-8 h-8 text-blue-600" /> Dashboard
          </h1>
          <p className="text-slate-500 mt-1">Welcome back — here's your freight overview</p>
        </div>
        <div className="flex gap-2">
          <Link to="/cargo" className="flex items-center gap-1 px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
            <Package className="w-4 h-4" /> Post Cargo
          </Link>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {STATS.map((s) => (
          <div key={s.label} className="bg-white rounded-xl p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-slate-500 mb-1">{s.label}</p>
                <p className="text-2xl font-bold text-slate-900">{s.value}</p>
              </div>
              <div className={`${s.color} p-2 rounded-lg`}>
                <s.icon className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${s.trend === 'up' ? 'text-emerald-600' : 'text-red-500'}`}>
              {s.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
              {s.change} this month
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl p-5 shadow-sm">
          <h2 className="font-bold text-slate-800 mb-4">Shipments by Mode (6 months)</h2>
          {mounted && (
            <Bar data={shipmentData} options={{ responsive: true, plugins: { legend: { position: 'top' } }, scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } } }} />
          )}
        </div>

        {/* Activity feed */}
        <div className="bg-white rounded-xl p-5 shadow-sm">
          <h2 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Bell className="w-4 h-4 text-blue-500" /> Recent Activity
          </h2>
          <div className="space-y-4">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="bg-slate-100 p-1.5 rounded-lg flex-shrink-0">
                  <a.icon className={`w-4 h-4 ${a.color}`} />
                </div>
                <div>
                  <p className="text-sm text-slate-700">{a.text}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Calculate Rate', href: '/calculators/shipping', icon: TrendingUp, color: 'blue' },
          { label: 'Find Carrier', href: '/carriers', icon: Truck, color: 'amber' },
          { label: 'Browse Marketplace', href: '/marketplace', icon: Users, color: 'violet' },
          { label: 'Download Contracts', href: '/documents', icon: FileText, color: 'red' },
        ].map((a) => (
          <Link key={a.label} to={a.href} className={`bg-${a.color}-50 hover:bg-${a.color}-100 border border-${a.color}-200 rounded-xl p-4 text-center transition-colors`}>
            <a.icon className={`w-6 h-6 text-${a.color}-600 mx-auto mb-2`} />
            <p className={`text-sm font-medium text-${a.color}-800`}>{a.label}</p>
          </Link>
        ))}
      </div>

      {/* Subscription prompt */}
      <div className="mt-6 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-xl p-6 flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Star className="w-5 h-5 text-yellow-300" />
            <span className="font-bold">You're on the Free Plan</span>
          </div>
          <p className="text-blue-100 text-sm">Upgrade to Professional for unlimited listings, priority matching, full carrier contacts and all documents.</p>
        </div>
        <Link to="/profile" className="bg-white text-blue-600 font-bold px-5 py-2.5 rounded-lg text-sm hover:bg-blue-50 flex-shrink-0">
          Upgrade Now
        </Link>
      </div>
    </div>
  )
}
