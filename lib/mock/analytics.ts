export const analyticsData = {
  summary: {
    totalRevenue: 128450,
    revenueGrowth: 14.2,
    totalOrders: 342,
    ordersGrowth: 8.5,
    newCustomers: 48,
    customersGrowth: 12.3,
    avgOrderValue: 376,
    aovGrowth: 5.2,
  },
  revenueByMonth: [
    { month: 'Jan', revenue: 8200, orders: 22 },
    { month: 'Feb', revenue: 9100, orders: 25 },
    { month: 'Mar', revenue: 10500, orders: 28 },
    { month: 'Apr', revenue: 9800, orders: 26 },
    { month: 'May', revenue: 11200, orders: 30 },
    { month: 'Jun', revenue: 10800, orders: 29 },
    { month: 'Jul', revenue: 12100, orders: 32 },
    { month: 'Aug', revenue: 11600, orders: 31 },
    { month: 'Sep', revenue: 10200, orders: 27 },
    { month: 'Oct', revenue: 11800, orders: 31 },
    { month: 'Nov', revenue: 12450, orders: 33 },
    { month: 'Dec', revenue: 10700, orders: 28 },
  ],
  revenueByCategory: [
    { category: 'Interior', revenue: 42500, percentage: 33 },
    { category: 'Exterior', revenue: 35200, percentage: 27 },
    { category: 'Industrial', revenue: 25800, percentage: 20 },
    { category: 'Waterproof', revenue: 14650, percentage: 12 },
    { category: 'Decorative', revenue: 10300, percentage: 8 },
  ],
  topProducts: [
    { name: 'Silkstone Interior Emulsion', units: 156, revenue: 24960 },
    { name: 'Stone Keep Exterior Masonry', units: 124, revenue: 19840 },
    { name: 'Obsidian Floor Epoxy', units: 89, revenue: 17800 },
    { name: 'Solstice Metallic Finish', units: 112, revenue: 9520 },
    { name: 'Tropical Shield Gloss', units: 98, revenue: 9604 },
  ],
  ordersByStatus: [
    { status: 'Delivered', count: 245 },
    { status: 'Shipped', count: 42 },
    { status: 'Processing', count: 28 },
    { status: 'Pending', count: 18 },
    { status: 'Cancelled', count: 9 },
  ],
  weeklyStats: [
    { day: 'Mon', orders: 12, revenue: 4520 },
    { day: 'Tue', orders: 15, revenue: 5640 },
    { day: 'Wed', orders: 18, revenue: 6780 },
    { day: 'Thu', orders: 14, revenue: 5270 },
    { day: 'Fri', orders: 22, revenue: 8280 },
    { day: 'Sat', orders: 25, revenue: 9400 },
    { day: 'Sun', orders: 8, revenue: 3010 },
  ],
}

export type AnalyticsSummary = typeof analyticsData.summary
export type RevenueByMonth = typeof analyticsData.revenueByMonth
export type RevenueByCategory = typeof analyticsData.revenueByCategory
export type TopProducts = typeof analyticsData.topProducts
export type OrdersByStatus = typeof analyticsData.ordersByStatus
