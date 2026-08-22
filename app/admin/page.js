import { connectDB } from '@/lib/db'
import Product from '@/models/Product'
import Order from '@/models/Order'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function AdminDashboard() {
  await connectDB()
  const [totalProducts, lowStock, pendingOrders, totalOrders] = await Promise.all([
    Product.countDocuments({ active: true }),
    Product.countDocuments({ active: true, stock: { $lte: 3 } }),
    Order.countDocuments({ status: { $in: ['pendiente', 'preparando'] } }),
    Order.countDocuments({}),
  ])

  const cards = [
    { label: 'Productos activos', value: totalProducts, href: '/admin/productos' },
    { label: 'Con poco stock (≤3)', value: lowStock, href: '/admin/productos' },
    { label: 'Pedidos por atender', value: pendingOrders, href: '/admin/pedidos' },
    { label: 'Pedidos totales', value: totalOrders, href: '/admin/pedidos' },
  ]

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className="hex-corner border border-steel-200 bg-white p-5 hover:border-signal">
            <p className="font-mono text-xs uppercase tracking-widest text-steel-400">{c.label}</p>
            <p className="mt-2 font-display text-3xl font-bold text-steel-900">{c.value}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/admin/productos/nuevo" className="rounded bg-signal px-5 py-2.5 text-sm font-bold uppercase text-white">
          + Nuevo producto
        </Link>
        <Link href="/admin/pedidos" className="rounded border border-steel-300 px-5 py-2.5 text-sm font-bold uppercase text-steel-700">
          Ver pedidos
        </Link>
      </div>
    </div>
  )
}
