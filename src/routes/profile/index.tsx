import { createFileRoute, Link } from '@tanstack/react-router'
import { UserCircle, Building2, Phone, Mail, Globe, Star, CreditCard, Bell, Shield, CheckCircle } from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/profile')({
  component: ProfilePage,
})

const PLANS = [
  { id: 'free', name: 'Free', price: '€0/month', features: ['5 cargo listings', 'Basic calculators', 'Carrier directory', '3 document downloads/month'], current: true },
  { id: 'professional', name: 'Professional', price: '€49/month', features: ['Unlimited listings', 'All calculators', 'Full carrier contacts', 'Priority matching', 'Full document library', 'Booking management'], current: false },
  { id: 'enterprise', name: 'Enterprise', price: '€199/month', features: ['Everything in Pro', 'API access', 'Account manager', 'Team accounts', 'Custom integrations', 'Analytics reporting'], current: false },
]

function ProfilePage() {
  const [tab, setTab] = useState<'profile' | 'subscription' | 'notifications'>('profile')
  const [form, setForm] = useState({ name: 'Demo User', email: 'demo@freighthub.eu', company: 'Demo Logistics GmbH', phone: '+49 40 123456', country: 'Germany', city: 'Hamburg', role: 'broker', website: 'www.demologistics.de' })

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm((f) => ({ ...f, [k]: e.target.value }))

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
          <UserCircle className="w-8 h-8 text-blue-600" /> Account & Profile
        </h1>
      </div>

      {/* Profile header */}
      <div className="bg-gradient-to-r from-slate-800 to-blue-900 text-white rounded-xl p-6 mb-6 flex items-center gap-4">
        <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-2xl font-bold">D</div>
        <div>
          <h2 className="text-xl font-bold">{form.name}</h2>
          <p className="text-blue-200">{form.company} · {form.city}, {form.country}</p>
          <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 bg-amber-400/20 border border-amber-400/30 text-amber-300 text-xs rounded-full">
            <Star className="w-3 h-3" /> Free Plan
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-slate-100 p-1 rounded-xl w-fit">
        {[
          { id: 'profile', label: 'Profile', icon: UserCircle },
          { id: 'subscription', label: 'Subscription', icon: CreditCard },
          { id: 'notifications', label: 'Notifications', icon: Bell },
        ].map((t) => (
          <button key={t.id} onClick={() => setTab(t.id as any)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${tab === t.id ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
            <t.icon className="w-4 h-4" /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'profile' && (
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h2 className="font-bold text-lg text-slate-800 mb-5 border-b pb-3">Personal & Company Information</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { label: 'Full Name', key: 'name', icon: UserCircle },
              { label: 'Company', key: 'company', icon: Building2 },
              { label: 'Phone', key: 'phone', icon: Phone },
              { label: 'Email', key: 'email', icon: Mail },
              { label: 'Website', key: 'website', icon: Globe },
              { label: 'City', key: 'city', icon: null },
            ].map(({ label, key, icon: Icon }) => (
              <div key={key}>
                <label className="text-sm font-medium text-slate-700 mb-1 block">{label}</label>
                <div className="relative">
                  {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />}
                  <input value={(form as any)[key]} onChange={set(key)}
                    className={`w-full border rounded-lg py-2 text-sm ${Icon ? 'pl-10 pr-4' : 'px-4'}`} />
                </div>
              </div>
            ))}
            <div>
              <label className="text-sm font-medium text-slate-700 mb-1 block">Country</label>
              <select value={form.country} onChange={set('country')} className="w-full border rounded-lg px-3 py-2 text-sm">
                {['Germany', 'Netherlands', 'Belgium', 'France', 'Spain', 'Italy', 'Poland', 'Denmark', 'Sweden', 'Norway', 'Finland', 'Austria', 'Switzerland', 'Greece', 'Portugal', 'UK', 'Other'].map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 mb-1 block">Account Type</label>
              <select value={form.role} onChange={set('role')} className="w-full border rounded-lg px-3 py-2 text-sm">
                <option value="shipper">Shipper / Cargo Owner</option>
                <option value="carrier">Carrier / Transport</option>
                <option value="broker">Freight Broker / Forwarder</option>
                <option value="shipbroker">Shipbroker / Charterer</option>
                <option value="buyer">Commodity Buyer</option>
                <option value="seller">Commodity Seller</option>
                <option value="ship_operator">Ship Operator</option>
              </select>
            </div>
          </div>
          <div className="mt-6 flex gap-3">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium">Save Changes</button>
            <button className="border text-slate-600 px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-50">Change Password</button>
          </div>
        </div>
      )}

      {tab === 'subscription' && (
        <div>
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            {PLANS.map((plan) => (
              <div key={plan.id} className={`bg-white rounded-xl p-5 shadow-sm border-2 ${plan.current ? 'border-blue-500' : 'border-slate-200'}`}>
                {plan.current && <span className="block text-xs text-blue-600 font-bold mb-1 uppercase">Current Plan</span>}
                <h3 className="font-bold text-lg text-slate-900">{plan.name}</h3>
                <p className="text-blue-600 font-bold text-xl mb-4">{plan.price}</p>
                <ul className="space-y-1.5 mb-5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                {!plan.current && (
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm font-medium">
                    {plan.id === 'enterprise' ? 'Contact Sales' : 'Upgrade'}
                  </button>
                )}
              </div>
            ))}
          </div>
          <div className="bg-slate-50 rounded-xl p-5 border text-sm text-slate-500">
            <p className="flex items-center gap-2"><Shield className="w-4 h-4 text-blue-500" /> All plans include secure Stripe-powered billing. Cancel anytime from your account settings.</p>
          </div>
        </div>
      )}

      {tab === 'notifications' && (
        <div className="bg-white rounded-xl p-6 shadow-sm space-y-4">
          <h2 className="font-bold text-lg text-slate-800 mb-3 border-b pb-3">Notification Preferences</h2>
          {[
            { label: 'New cargo matches for my listings', key: 'cargo_match' },
            { label: 'Booking status updates', key: 'booking_status' },
            { label: 'New messages from carriers/shippers', key: 'messages' },
            { label: 'Marketplace responses to my listings', key: 'marketplace' },
            { label: 'Weekly freight market digest', key: 'digest' },
            { label: 'New contracts added to document library', key: 'documents' },
            { label: 'Platform updates and announcements', key: 'platform' },
          ].map((n) => (
            <div key={n.key} className="flex items-center justify-between py-2 border-b last:border-0">
              <span className="text-sm text-slate-700">{n.label}</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-9 h-5 bg-slate-200 peer-checked:bg-blue-600 rounded-full peer peer-focus:ring-2 peer-focus:ring-blue-300 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-4" />
              </label>
            </div>
          ))}
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium">Save Preferences</button>
        </div>
      )}
    </div>
  )
}
