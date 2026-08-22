import { connectDB } from '@/lib/db'
import Order from '@/models/Order'
import OrderManager from '@/components/admin/OrderManager'
import { notFound } from 'next/navigation'

export const dynamic = 'force-dynamic'

export default async function AdminOrderDetailPage({ params }) {
  await connectDB()
  const order = await Order.findById(params.id).lean()
  if (!order) notFound()

  return (
    <div>
      <h2 className="mb-6 font-display text-xl font-bold uppercase text-steel-900">Pedido #{order.orderNumber}</h2>
      <OrderManager order={JSON.parse(JSON.stringify(order))} />
    </div>
  )
}
