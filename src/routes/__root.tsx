import { HeadContent, Scripts, createRootRoute, Link, Outlet, useRouter } from '@tanstack/react-router'
import { useState } from 'react'
import {
  Ship,
  Calculator,
  Package,
  Truck,
  Users,
  FileText,
  Calendar,
  BarChart3,
  Menu,
  X,
  ChevronDown,
  LogIn,
  UserCircle,
  Globe,
  Anchor,
} from 'lucide-react'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'FreightHub Europe — Freight Forwarding Platform' },
      { name: 'description', content: 'Complete freight forwarding platform for air, sea, land and rail shipping across Europe. Match shippers with carriers, calculate rates, manage bookings.' },
    ],
  }),
  shellComponent: RootDocument,
})

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: BarChart3 },
  {
    label: 'Calculators',
    icon: Calculator,
    children: [
      { label: 'Freight Rates', href: '/calculators/shipping', icon: Truck },
      { label: 'Fuel Costs', href: '/calculators/fuel', icon: Globe },
      { label: 'Ship Charter', href: '/calculators/charter', icon: Anchor },
    ],
  },
  { label: 'Cargo Board', href: '/cargo', icon: Package },
  { label: 'Carriers', href: '/carriers', icon: Truck },
  { label: 'Marketplace', href: '/marketplace', icon: Users },
  { label: 'Documents', href: '/documents', icon: FileText },
  { label: 'Bookings', href: '/bookings', icon: Calendar },
]

function RootDocument({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [calcOpen, setCalcOpen] = useState(false)

  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-slate-50 min-h-screen">
        {/* Top Nav */}
        <nav className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <Link to="/" className="flex items-center gap-2 font-bold text-xl text-white hover:text-blue-300 transition-colors">
                <Ship className="w-7 h-7 text-blue-400" />
                <span>FreightHub</span>
                <span className="text-blue-400 text-sm font-medium hidden sm:block">Europe</span>
              </Link>

              {/* Desktop Nav */}
              <div className="hidden lg:flex items-center gap-1">
                {navItems.map((item) =>
                  item.children ? (
                    <div key={item.label} className="relative group">
                      <button
                        onClick={() => setCalcOpen((o) => !o)}
                        className="flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
                      >
                        <item.icon className="w-4 h-4" />
                        {item.label}
                        <ChevronDown className="w-3 h-3" />
                      </button>
                      <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-md shadow-lg py-1 hidden group-hover:block z-10">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            to={child.href}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700"
                          >
                            <child.icon className="w-4 h-4" />
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      key={item.href}
                      to={item.href!}
                      className="flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
                      activeProps={{ className: 'bg-blue-700 text-white' }}
                    >
                      <item.icon className="w-4 h-4" />
                      {item.label}
                    </Link>
                  ),
                )}
              </div>

              {/* Auth buttons */}
              <div className="hidden lg:flex items-center gap-2">
                <Link to="/auth/login" className="flex items-center gap-1 px-3 py-2 text-sm text-slate-300 hover:text-white transition-colors">
                  <LogIn className="w-4 h-4" />
                  Login
                </Link>
                <Link to="/auth/signup" className="flex items-center gap-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition-colors">
                  <UserCircle className="w-4 h-4" />
                  Sign Up
                </Link>
              </div>

              {/* Mobile menu button */}
              <button
                className="lg:hidden p-2 rounded-md text-slate-300 hover:text-white"
                onClick={() => setMenuOpen((o) => !o)}
              >
                {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {menuOpen && (
            <div className="lg:hidden bg-slate-800 border-t border-slate-700 px-4 py-3 space-y-1">
              {navItems.map((item) =>
                item.children ? (
                  <div key={item.label}>
                    <p className="text-xs text-slate-400 uppercase tracking-wider px-3 pt-2">{item.label}</p>
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        to={child.href}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 rounded-md text-sm text-slate-300 hover:text-white hover:bg-slate-700"
                      >
                        <child.icon className="w-4 h-4" />
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={item.href}
                    to={item.href!}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-md text-sm text-slate-300 hover:text-white hover:bg-slate-700"
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </Link>
                ),
              )}
              <div className="border-t border-slate-700 pt-3 mt-3 flex gap-2">
                <Link to="/auth/login" onClick={() => setMenuOpen(false)} className="flex-1 text-center px-3 py-2 text-sm text-slate-300 hover:text-white border border-slate-600 rounded-md">Login</Link>
                <Link to="/auth/signup" onClick={() => setMenuOpen(false)} className="flex-1 text-center px-3 py-2 text-sm bg-blue-600 text-white rounded-md">Sign Up</Link>
              </div>
            </div>
          )}
        </nav>

        <main>{children}</main>

        <footer className="bg-slate-900 text-slate-400 mt-16 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center gap-2 text-white font-bold text-lg mb-3">
                  <Ship className="w-5 h-5 text-blue-400" />
                  FreightHub
                </div>
                <p className="text-sm">Europe's premier freight forwarding & logistics platform.</p>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-3">Platform</h4>
                <ul className="space-y-1 text-sm">
                  <li><Link to="/cargo" className="hover:text-white">Cargo Board</Link></li>
                  <li><Link to="/carriers" className="hover:text-white">Carrier Directory</Link></li>
                  <li><Link to="/marketplace" className="hover:text-white">Commodity Market</Link></li>
                  <li><Link to="/bookings" className="hover:text-white">Bookings</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-3">Calculators</h4>
                <ul className="space-y-1 text-sm">
                  <li><Link to="/calculators/shipping" className="hover:text-white">Freight Rates</Link></li>
                  <li><Link to="/calculators/fuel" className="hover:text-white">Fuel Costs</Link></li>
                  <li><Link to="/calculators/charter" className="hover:text-white">Ship Charter</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-3">Resources</h4>
                <ul className="space-y-1 text-sm">
                  <li><Link to="/documents" className="hover:text-white">ICC Contracts</Link></li>
                  <li><Link to="/documents" className="hover:text-white">BIMCO/FONASBA</Link></li>
                  <li><Link to="/documents" className="hover:text-white">Charter Parties</Link></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-slate-800 pt-6 text-center text-xs">
              © {new Date().getFullYear()} FreightHub Europe. All rights reserved. For professional use only.
            </div>
          </div>
        </footer>
        <Scripts />
      </body>
    </html>
  )
}
