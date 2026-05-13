import { products } from './products'

export type Order = {
  id: string
  customer: { name: string; email: string; location: string; phone: string }
  items: {
    productId: string
    productName: string
    colorName: string
    volume: number
    quantity: number
    price: number
  }[]
  subtotal: number
  shipping: number
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  paymentMethod: 'card' | 'mobile_money'
  createdAt: string
  updatedAt: string
  trackingNumber?: string
  deliveryAddress: string
}

const customerNames = [
  'Kwame Asante', 'Ama Serwaa', 'Kofi Mensah', 'Akua Boateng', 'Yaw Owusu',
  'Abena Darko', 'Kweku Appiah', 'Efua Nyarko', 'Kojo Amoako', 'Adwoa Gyamfi',
  'Nana Osei', 'Akosua Frimpong', 'Kwabena Adjei', 'Afua Bonsu', 'Fiifi Ansah',
  'Maame Esi', 'Papa Kofi', 'Afia Asantewaa', 'Yaw Boadu', 'Esi Kukua'
]

const locations = [
  'Accra', 'Kumasi', 'Takoradi', 'Tema', 'Cape Coast',
  'Tamale', 'Sunyani', 'Ho', 'Koforidua', 'Techiman'
]

const addresses = [
  '23 Oxford Street, Osu', '45 Liberation Road, Airport', '12 Ring Road Central',
  '78 Spintex Road', '34 Cantonments Road', '56 East Legon', '89 Dansoman Highway',
  '15 Labadi Beach Road', '67 Madina Estate', '90 Ashongman Estate'
]

function generateOrders(): Order[] {
  const orders: Order[] = []
  const statuses: Order['status'][] = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']
  const paymentMethods: Order['paymentMethod'][] = ['card', 'mobile_money']

  for (let i = 1; i <= 30; i++) {
    const numItems = Math.floor(Math.random() * 4) + 1
    const orderItems: Order['items'] = []
    let subtotal = 0

    for (let j = 0; j < numItems; j++) {
      const product = products[Math.floor(Math.random() * products.length)]
      const volume = product.volumes[Math.floor(Math.random() * product.volumes.length)]
      const color = product.colors[Math.floor(Math.random() * product.colors.length)]
      const quantity = Math.floor(Math.random() * 3) + 1
      const lineTotal = volume.price * quantity

      orderItems.push({
        productId: product.id,
        productName: product.name,
        colorName: color.name,
        volume: volume.litres,
        quantity,
        price: volume.price,
      })

      subtotal += lineTotal
    }

    const shipping = subtotal > 200 ? 0 : 15
    const status = statuses[Math.floor(Math.random() * statuses.length)]
    const daysAgo = Math.floor(Math.random() * 60)
    const createdAt = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000).toISOString()
    const updatedAt = new Date(Date.now() - Math.floor(daysAgo / 2) * 24 * 60 * 60 * 1000).toISOString()

    const customerName = customerNames[Math.floor(Math.random() * customerNames.length)]
    const location = locations[Math.floor(Math.random() * locations.length)]

    orders.push({
      id: `KP-2024-${String(i).padStart(4, '0')}`,
      customer: {
        name: customerName,
        email: customerName.toLowerCase().replace(' ', '.') + '@email.com',
        location,
        phone: `+233 ${Math.floor(Math.random() * 900000000 + 100000000)}`,
      },
      items: orderItems,
      subtotal,
      shipping,
      total: subtotal + shipping,
      status,
      paymentMethod: paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
      createdAt,
      updatedAt,
      trackingNumber: status === 'shipped' || status === 'delivered' ? `GH${Math.floor(Math.random() * 9000000000 + 1000000000)}` : undefined,
      deliveryAddress: `${addresses[Math.floor(Math.random() * addresses.length)]}, ${location}`,
    })
  }

  return orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export const orders = generateOrders()

export function getOrderById(id: string): Order | undefined {
  return orders.find((o) => o.id === id)
}

export function getOrdersByStatus(status: Order['status']): Order[] {
  return orders.filter((o) => o.status === status)
}

export function getRecentOrders(limit: number = 10): Order[] {
  return orders.slice(0, limit)
}
