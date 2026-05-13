'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Users, 
  TrendingUp, 
  Search, 
  Filter, 
  MoreVertical, 
  Plus, 
  Edit2, 
  Trash2, 
  Eye,
  CheckCircle2,
  Clock,
  Truck,
  XCircle,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { useAdminStore } from '@/store/adminStore'
import { formatCurrency, cn } from '@/lib/utils'

type Tab = 'overview' | 'orders' | 'products' | 'customers'

export default function AdminPage() {
  const { 
    products, 
    orders, 
    initialized, 
    initialize, 
    updateOrderStatus, 
    deleteProduct 
  } = useAdminStore()
  
  const [activeTab, setActiveTab] = useState<Tab>('overview')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    initialize()
  }, [initialize])

  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((acc, curr) => acc + curr.total, 0)
    const pendingOrders = orders.filter(o => o.status === 'pending').length
    const totalProducts = products.length
    const uniqueCustomers = new Set(orders.map(o => o.customer.email)).size

    return [
      { label: 'Total Revenue', value: formatCurrency(totalRevenue), icon: TrendingUp, color: 'text-brand-gold', trend: '+12.5%', isUp: true },
      { label: 'Pending Orders', value: pendingOrders.toString(), icon: Clock, color: 'text-brand-sage', trend: '-2', isUp: false },
      { label: 'Total Products', value: totalProducts.toString(), icon: Package, color: 'text-brand-parchment', trend: '+4', isUp: true },
      { label: 'Customers', value: uniqueCustomers.toString(), icon: Users, color: 'text-brand-smoke', trend: '+18%', isUp: true },
    ]
  }, [orders, products])

  const filteredOrders = useMemo(() => {
    return orders.filter(o => 
      o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customer.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [orders, searchQuery])

  const filteredProducts = useMemo(() => {
    return products.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [products, searchQuery])

  if (!initialized) return null

  return (
    <>
      <Navbar />
      
      <main className="bg-brand-obsidian min-h-screen pt-24 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div>
              <h1 className="font-serif text-4xl text-brand-parchment">
                Admin <span className="italic text-brand-gold">Dashboard</span>
              </h1>
              <p className="text-brand-smoke mt-1">Welcome back. Here&apos;s what&apos;s happening today.</p>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-smoke" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-brand-ink border border-brand-graphite rounded-lg text-sm text-brand-parchment focus:border-brand-gold outline-none w-64"
                />
              </div>
              <button className="p-2 bg-brand-ink border border-brand-graphite rounded-lg text-brand-smoke hover:text-brand-parchment transition-colors">
                <Filter className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-brand-graphite mb-8 overflow-x-auto">
            {(['overview', 'orders', 'products', 'customers'] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  'px-6 py-4 text-sm font-medium transition-colors capitalize relative whitespace-nowrap',
                  activeTab === tab ? 'text-brand-gold' : 'text-brand-smoke hover:text-brand-parchment'
                )}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeAdminTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Content */}
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {stats.map((stat) => (
                    <div key={stat.label} className="bg-brand-ink p-6 rounded-xl border border-brand-graphite">
                      <div className="flex items-center justify-between mb-4">
                        <div className={cn('p-2 rounded-lg bg-brand-obsidian', stat.color)}>
                          <stat.icon className="h-5 w-5" />
                        </div>
                        <div className={cn('flex items-center gap-1 text-xs font-medium', stat.isUp ? 'text-brand-sage' : 'text-brand-rust')}>
                          {stat.isUp ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                          {stat.trend}
                        </div>
                      </div>
                      <p className="text-sm text-brand-smoke">{stat.label}</p>
                      <h3 className="text-2xl font-serif text-brand-parchment mt-1">{stat.value}</h3>
                    </div>
                  ))}
                </div>

                {/* Recent Orders Preview */}
                <div className="bg-brand-ink rounded-xl border border-brand-graphite overflow-hidden">
                  <div className="px-6 py-5 border-b border-brand-graphite flex items-center justify-between">
                    <h3 className="text-brand-parchment font-medium">Recent Orders</h3>
                    <button onClick={() => setActiveTab('orders')} className="text-xs text-brand-gold hover:underline">
                      View All
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-brand-obsidian/50 text-[10px] uppercase tracking-widest text-brand-smoke">
                          <th className="px-6 py-4 font-medium">Order ID</th>
                          <th className="px-6 py-4 font-medium">Customer</th>
                          <th className="px-6 py-4 font-medium">Status</th>
                          <th className="px-6 py-4 font-medium">Total</th>
                          <th className="px-6 py-4 font-medium text-right">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-brand-graphite">
                        {orders.slice(0, 5).map((order) => (
                          <tr key={order.id} className="text-sm hover:bg-brand-obsidian/30 transition-colors group">
                            <td className="px-6 py-4 font-medium text-brand-parchment">{order.id}</td>
                            <td className="px-6 py-4">
                              <div className="flex flex-col">
                                <span className="text-brand-parchment">{order.customer.name}</span>
                                <span className="text-xs text-brand-smoke">{order.customer.location}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <StatusBadge status={order.status} />
                            </td>
                            <td className="px-6 py-4 text-brand-gold font-medium">{formatCurrency(order.total)}</td>
                            <td className="px-6 py-4 text-right text-brand-smoke">
                              {new Date(order.createdAt).toLocaleDateString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'orders' && (
              <motion.div
                key="orders"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="bg-brand-ink rounded-xl border border-brand-graphite overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-brand-obsidian/50 text-[10px] uppercase tracking-widest text-brand-smoke">
                          <th className="px-6 py-4 font-medium">Order ID</th>
                          <th className="px-6 py-4 font-medium">Customer</th>
                          <th className="px-6 py-4 font-medium">Items</th>
                          <th className="px-6 py-4 font-medium">Status</th>
                          <th className="px-6 py-4 font-medium">Total</th>
                          <th className="px-6 py-4 font-medium text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-brand-graphite">
                        {filteredOrders.map((order) => (
                          <tr key={order.id} className="text-sm hover:bg-brand-obsidian/30 transition-colors group">
                            <td className="px-6 py-4 font-medium text-brand-parchment">{order.id}</td>
                            <td className="px-6 py-4">
                              <div className="flex flex-col">
                                <span className="text-brand-parchment">{order.customer.name}</span>
                                <span className="text-xs text-brand-smoke">{order.customer.email}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-brand-smoke">
                              {order.items.length} items
                            </td>
                            <td className="px-6 py-4">
                              <select
                                value={order.status}
                                onChange={(e) => updateOrderStatus(order.id, e.target.value as any)}
                                className="bg-transparent border-none text-xs focus:ring-0 cursor-pointer p-0"
                              >
                                <option value="pending">Pending</option>
                                <option value="processing">Processing</option>
                                <option value="shipped">Shipped</option>
                                <option value="delivered">Delivered</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                            </td>
                            <td className="px-6 py-4 text-brand-gold font-medium">{formatCurrency(order.total)}</td>
                            <td className="px-6 py-4 text-right">
                              <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-1.5 hover:bg-brand-graphite rounded transition-colors text-brand-smoke hover:text-brand-parchment">
                                  <Eye className="h-4 w-4" />
                                </button>
                                <button className="p-1.5 hover:bg-brand-graphite rounded transition-colors text-brand-smoke hover:text-brand-parchment">
                                  <MoreVertical className="h-4 w-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'products' && (
              <motion.div
                key="products"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="flex justify-end">
                  <button className="flex items-center gap-2 px-4 py-2 bg-brand-gold text-brand-obsidian font-medium rounded-lg hover:bg-brand-gold-light transition-colors">
                    <Plus className="h-4 w-4" />
                    Add Product
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <div key={product.id} className="bg-brand-ink rounded-xl border border-brand-graphite overflow-hidden group">
                      <div className="relative aspect-video">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                          <button className="p-2 bg-brand-parchment text-brand-obsidian rounded-full hover:scale-110 transition-transform">
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => deleteProduct(product.id)}
                            className="p-2 bg-brand-rust text-brand-parchment rounded-full hover:scale-110 transition-transform"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <div className="p-5">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="text-brand-parchment font-medium truncate">{product.name}</h4>
                            <p className="text-xs text-brand-smoke capitalize">{product.category} · {product.subcategory}</p>
                          </div>
                          <span className={cn(
                            'text-[10px] px-2 py-0.5 rounded-full font-medium',
                            product.inStock ? 'bg-brand-sage/20 text-brand-sage' : 'bg-brand-rust/20 text-brand-rust'
                          )}>
                            {product.inStock ? 'In Stock' : 'Out of Stock'}
                          </span>
                        </div>
                        <div className="flex items-center justify-between mt-4 pt-4 border-t border-brand-graphite">
                          <span className="text-brand-gold font-medium">{formatCurrency(product.volumes[0].price)}</span>
                          <span className="text-xs text-brand-smoke">{product.reviewCount} reviews</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'customers' && (
              <motion.div
                key="customers"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="bg-brand-ink rounded-xl border border-brand-graphite overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-brand-obsidian/50 text-[10px] uppercase tracking-widest text-brand-smoke">
                          <th className="px-6 py-4 font-medium">Customer</th>
                          <th className="px-6 py-4 font-medium">Email</th>
                          <th className="px-6 py-4 font-medium">Location</th>
                          <th className="px-6 py-4 font-medium">Total Orders</th>
                          <th className="px-6 py-4 font-medium text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-brand-graphite">
                        {Array.from(new Set(orders.map(o => o.customer.email))).map(email => {
                          const customerOrders = orders.filter(o => o.customer.email === email)
                          const customer = customerOrders[0].customer
                          return (
                            <tr key={email} className="text-sm hover:bg-brand-obsidian/30 transition-colors group">
                              <td className="px-6 py-4 font-medium text-brand-parchment">{customer.name}</td>
                              <td className="px-6 py-4 text-brand-smoke">{email}</td>
                              <td className="px-6 py-4 text-brand-smoke">{customer.location}</td>
                              <td className="px-6 py-4 text-brand-parchment">{customerOrders.length}</td>
                              <td className="px-6 py-4 text-right">
                                <button className="p-1.5 hover:bg-brand-graphite rounded transition-colors text-brand-smoke hover:text-brand-parchment">
                                  <ChevronRight className="h-4 w-4" />
                                </button>
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <Footer />
    </>
  )
}

function StatusBadge({ status }: { status: string }) {
  switch (status) {
    case 'delivered':
      return (
        <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 bg-brand-sage/20 text-brand-sage rounded-full">
          <CheckCircle2 className="h-3 w-3" />
          Delivered
        </span>
      )
    case 'shipped':
      return (
        <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 bg-blue-500/20 text-blue-400 rounded-full">
          <Truck className="h-3 w-3" />
          Shipped
        </span>
      )
    case 'processing':
      return (
        <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 bg-brand-gold/20 text-brand-gold rounded-full">
          <ShoppingBag className="h-3 w-3" />
          Processing
        </span>
      )
    case 'pending':
      return (
        <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 bg-brand-smoke/20 text-brand-smoke rounded-full">
          <Clock className="h-3 w-3" />
          Pending
        </span>
      )
    case 'cancelled':
      return (
        <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 bg-brand-rust/20 text-brand-rust rounded-full">
          <XCircle className="h-3 w-3" />
          Cancelled
        </span>
      )
    default:
      return null
  }
}
