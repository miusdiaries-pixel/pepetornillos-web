import Link from 'next/link'
import { connectDB } from '@/lib/db'
import Order from '@/models/Order'

export const dynamic = 'force-dynamic'

const statusColor = {
  pendiente: 'bg-warn/10 text-warn',
  preparando: 'bg-blue-100 text-blue-700',
  enviado: 'bg-blue-100 text-blue-700',
  listo_recogida: 'bg-blue-100 text-blue-700',
  entregado: 'bg-ok/10 text-ok',
  cancelado: 'bg-red-100 text-red-700',
}

export default async function AdminOrdersPage() {
  await connectDB()
  const orders = await Order.find({}).sort({ createdAt: -1 }).lean()

  return (
    <div>
      <h2 className="mb-4 font-display text-xl font-bold uppercase text-steel-900">Pedidos ({orders.length})</h2>

      {orders.length === 0 ? (
        <p className="rounded border border-dashed border-steel-300 bg-white p-8 text-center text-steel-500">Aún no hay pedidos.</p>
      ) : (
        <div className="overflow-x-auto rounded border border-steel-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-steel-50 text-left text-xs uppercase tracking-wide text-steel-500">
              <tr>
                <th className="px-4 py-3">Pedido</th>
                <th className="px-4 py-3">Cliente</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Pago</th>
                <th className="px-4 py-3">Estado</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-steel-100">
              {orders.map((o) => (
                <tr key={o._id}>
                  <td className="px-4 py-3 font-mono font-semibold text-steel-900">#{o.orderNumber}</td>
                  <td className="px-4 py-3">{o.customerName}</td>
                  <td className="px-4 py-3 font-mono">${o.total.toLocaleString('es-CO')}</td>
                  <td className="px-4 py-3 capitalize">{o.paymentStatus}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold capitalize ${statusColor[o.status] || ''}`}>
                      {o.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link href={`/admin/pedidos/${o._id}`} className="font-semibold text-signal hover:underline">Gestionar</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
