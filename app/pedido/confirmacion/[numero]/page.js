import Link from 'next/link'
import { connectDB } from '@/lib/db'
import Order from '@/models/Order'

export const dynamic = 'force-dynamic'

async function getOrder(numero) {
  await connectDB()
  const order = await Order.findOne({ orderNumber: numero }).lean()
  if (!order) return null
  return JSON.parse(JSON.stringify(order))
}

export default async function ConfirmacionPage({ params }) {
  const order = await getOrder(params.numero)

  if (!order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold uppercase text-steel-900">Pedido no encontrado</h1>
        <Link href="/" className="mt-4 inline-block text-signal hover:underline">Volver al inicio</Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-ok/10 text-ok">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5" /></svg>
        </div>
        <h1 className="mt-4 font-display text-3xl font-bold uppercase text-steel-900">¡Pedido recibido!</h1>
        <p className="mt-1 text-steel-600">Número de pedido</p>
        <p className="font-mono text-2xl font-bold text-signal">{order.orderNumber}</p>
      </div>

      <div className="hex-corner mt-8 border border-steel-200 bg-white p-6">
        <div className="mb-3 flex justify-between text-sm">
          <span className="text-steel-500">Estado del pago</span>
          <span className="font-semibold capitalize">{order.paymentStatus}</span>
        </div>
        <div className="mb-3 flex justify-between text-sm">
          <span className="text-steel-500">Estado del pedido</span>
          <span className="font-semibold capitalize">{order.status.replace('_', ' ')}</span>
        </div>
        <div className="mb-3 flex justify-between text-sm">
          <span className="text-steel-500">Entrega</span>
          <span className="font-semibold">{order.deliveryMethod === 'recogida' ? 'Recogida en tienda' : 'Envío a domicilio'}</span>
        </div>
        <div className="flex justify-between border-t border-steel-200 pt-3 font-display text-lg font-bold uppercase">
          <span>Total</span><span className="font-mono">${order.total.toLocaleString('es-CO')}</span>
        </div>
      </div>

      <p className="mt-4 text-center text-sm text-steel-500">
        Guarda tu número de pedido y tu correo — los necesitas para rastrear el estado del envío.
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link href={`/rastreo`} className="flex-1 rounded border border-steel-300 py-3 text-center font-display font-bold uppercase text-steel-700 hover:border-signal hover:text-signal">
          Rastrear pedido
        </Link>
        <a href={`https://wa.me/573102798151?text=${encodeURIComponent(`Hola, quiero confirmar mi pedido #${order.orderNumber}`)}`} className="flex-1 rounded bg-signal py-3 text-center font-display font-bold uppercase text-white hover:bg-signal-dark">
          Avisar por WhatsApp
        </a>
      </div>
    </div>
  )
}
