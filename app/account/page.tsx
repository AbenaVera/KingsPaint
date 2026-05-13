'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/layout/CartDrawer'
import { User, Package, Settings, LogOut, ChevronRight, MapPin, CreditCard } from 'lucide-react'
import { cn } from '@/lib/utils'

const mockOrders = [
  {
    id: 'KP-10293',
    date: 'May 12, 2026',
    status: 'Delivered',
    total: 540.00,
    items: 3,
  },
  {
    id: 'KP-09842',
    date: 'April 28, 2026',
    status: 'Delivered',
    total: 120.00,
    items: 1,
  },
  {
    id: 'KP-08721',
    date: 'March 15, 2026',
    status: 'Delivered',
    total: 890.50,
    items: 5,
  },
]

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'settings'>('profile')

  return (
    <>
      <Navbar />
      <CartDrawer />

      <main className="bg-brand-obsidian min-h-screen pt-24 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-8 mt-8">
            {/* Sidebar */}
            <aside className="w-full md:w-64 flex-shrink-0">
              <div className="bg-brand-ink rounded-xl border border-brand-graphite overflow-hidden">
                <div className="p-6 border-b border-brand-graphite flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-gold flex items-center justify-center text-brand-obsidian font-serif text-xl">
                    AV
                  </div>
                  <div>
                    <h2 className="text-brand-parchment font-medium">Abena Vera</h2>
                    <p className="text-xs text-brand-smoke">Standard Member</p>
                  </div>
                </div>
                <nav className="p-2">
                  <button
                    onClick={() => setActiveTab('profile')}
                    className={cn(
                      'w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors',
                      activeTab === 'profile' ? 'bg-brand-gold text-brand-obsidian' : 'text-brand-smoke hover:bg-brand-graphite/30 hover:text-brand-parchment'
                    )}
                  >
                    <User className="h-4 w-4" />
                    Profile Overview
                  </button>
                  <button
                    onClick={() => setActiveTab('orders')}
                    className={cn(
                      'w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors',
                      activeTab === 'orders' ? 'bg-brand-gold text-brand-obsidian' : 'text-brand-smoke hover:bg-brand-graphite/30 hover:text-brand-parchment'
                    )}
                  >
                    <Package className="h-4 w-4" />
                    My Orders
                  </button>
                  <button
                    onClick={() => setActiveTab('settings')}
                    className={cn(
                      'w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors',
                      activeTab === 'settings' ? 'bg-brand-gold text-brand-obsidian' : 'text-brand-smoke hover:bg-brand-graphite/30 hover:text-brand-parchment'
                    )}
                  >
                    <Settings className="h-4 w-4" />
                    Account Settings
                  </button>
                  <div className="mt-4 pt-4 border-t border-brand-graphite">
                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-brand-rust hover:bg-brand-rust/10 transition-colors">
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </div>
                </nav>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {activeTab === 'profile' && (
                <div className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="bg-brand-ink p-6 rounded-xl border border-brand-graphite">
                      <h3 className="text-brand-parchment font-medium mb-4 flex items-center gap-2">
                        <User className="h-4 w-4 text-brand-gold" />
                        Personal Info
                      </h3>
                      <div className="space-y-3">
                        <div>
                          <p className="text-xs text-brand-smoke uppercase tracking-wider">Email</p>
                          <p className="text-sm text-brand-parchment">Veramensah2004@gmail.com</p>
                        </div>
                        <div>
                          <p className="text-xs text-brand-smoke uppercase tracking-wider">Phone</p>
                          <p className="text-sm text-brand-parchment">+233 24 123 4567</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-brand-ink p-6 rounded-xl border border-brand-graphite">
                      <h3 className="text-brand-parchment font-medium mb-4 flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-brand-gold" />
                        Primary Address
                      </h3>
                      <div className="space-y-1">
                        <p className="text-sm text-brand-parchment">No. 15 Sunflower Street</p>
                        <p className="text-sm text-brand-parchment">East Legon, Accra</p>
                        <p className="text-sm text-brand-parchment">Ghana</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-brand-ink p-6 rounded-xl border border-brand-graphite">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-brand-parchment font-medium flex items-center gap-2">
                        <Package className="h-4 w-4 text-brand-gold" />
                        Recent Orders
                      </h3>
                      <button 
                        onClick={() => setActiveTab('orders')}
                        className="text-xs text-brand-gold hover:underline"
                      >
                        View all
                      </button>
                    </div>
                    <div className="space-y-4">
                      {mockOrders.slice(0, 2).map((order) => (
                        <div key={order.id} className="flex items-center justify-between p-4 bg-brand-obsidian rounded-lg border border-brand-graphite">
                          <div>
                            <p className="text-sm font-medium text-brand-parchment">{order.id}</p>
                            <p className="text-xs text-brand-smoke">{order.date}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium text-brand-gold">GHS {order.total.toFixed(2)}</p>
                            <span className="text-[10px] px-2 py-0.5 bg-brand-sage/20 text-brand-sage rounded-full">
                              {order.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'orders' && (
                <div className="bg-brand-ink rounded-xl border border-brand-graphite overflow-hidden">
                  <div className="p-6 border-b border-brand-graphite">
                    <h3 className="text-brand-parchment font-medium">Order History</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-brand-obsidian text-xs text-brand-smoke uppercase tracking-wider">
                          <th className="px-6 py-4 font-medium">Order ID</th>
                          <th className="px-6 py-4 font-medium">Date</th>
                          <th className="px-6 py-4 font-medium">Items</th>
                          <th className="px-6 py-4 font-medium">Status</th>
                          <th className="px-6 py-4 font-medium text-right">Total</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-brand-graphite">
                        {mockOrders.map((order) => (
                          <tr key={order.id} className="text-sm hover:bg-brand-obsidian transition-colors">
                            <td className="px-6 py-4 font-medium text-brand-parchment">{order.id}</td>
                            <td className="px-6 py-4 text-brand-smoke">{order.date}</td>
                            <td className="px-6 py-4 text-brand-smoke">{order.items}</td>
                            <td className="px-6 py-4">
                              <span className="text-[10px] px-2 py-0.5 bg-brand-sage/20 text-brand-sage rounded-full">
                                {order.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right font-medium text-brand-gold">
                              GHS {order.total.toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="space-y-6">
                  <div className="bg-brand-ink p-6 rounded-xl border border-brand-graphite">
                    <h3 className="text-brand-parchment font-medium mb-6">Security Settings</h3>
                    <div className="space-y-4">
                      <button className="w-full flex items-center justify-between p-4 bg-brand-obsidian rounded-lg border border-brand-graphite hover:border-brand-smoke transition-colors">
                        <div className="text-left">
                          <p className="text-sm font-medium text-brand-parchment">Change Password</p>
                          <p className="text-xs text-brand-smoke">Update your password to keep your account secure</p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-brand-smoke" />
                      </button>
                      <button className="w-full flex items-center justify-between p-4 bg-brand-obsidian rounded-lg border border-brand-graphite hover:border-brand-smoke transition-colors">
                        <div className="text-left">
                          <p className="text-sm font-medium text-brand-parchment">Two-Factor Authentication</p>
                          <p className="text-xs text-brand-smoke">Add an extra layer of security to your account</p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-brand-smoke" />
                      </button>
                    </div>
                  </div>

                  <div className="bg-brand-ink p-6 rounded-xl border border-brand-graphite">
                    <h3 className="text-brand-parchment font-medium mb-6">Payment Methods</h3>
                    <div className="flex items-center gap-4 p-4 bg-brand-obsidian rounded-lg border border-brand-graphite">
                      <div className="w-10 h-6 bg-brand-graphite rounded flex items-center justify-center">
                        <CreditCard className="h-4 w-4 text-brand-smoke" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-brand-parchment">Visa ending in 4242</p>
                        <p className="text-xs text-brand-smoke">Expires 12/28</p>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 bg-brand-gold/20 text-brand-gold rounded-full">
                        Primary
                      </span>
                    </div>
                    <button className="mt-4 text-sm text-brand-gold hover:underline">
                      + Add New Payment Method
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
