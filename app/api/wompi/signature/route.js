import { NextResponse } from 'next/server'
import crypto from 'crypto'
import { connectDB } from '@/lib/db'
import Order from '@/models/Order'

export const dynamic = 'force-dynamic'

// Genera la firma de integridad que exige Wompi para el Web Checkout.
// Referencia: SHA256(reference + amountInCents + currency + secretoDeIntegridad)
export async function POST(req) {
  await connectDB()
  const { orderId } = await req.json()

  const order = await Order.findById(orderId)
  if (!order) return NextResponse.json({ error: 'Pedido no encontrado' }, { status: 404 })

  const secret = process.env.WOMPI_INTEGRITY_SECRET
  const publicKey = process.env.WOMPI_PUBLIC_KEY
  if (!secret || !publicKey) {
    return NextResponse.json({ error: 'Los pagos aún no están configurados. Contacta al almacén por WhatsApp para completar tu pedido.' }, { status: 503 })
  }

  const amountInCents = Math.round(order.total * 100)
  const currency = 'COP'
  const raw = `${order.wompiReference}${amountInCents}${currency}${secret}`
  const signature = crypto.createHash('sha256').update(raw).digest('hex')

  return NextResponse.json({
    publicKey,
    reference: order.wompiReference,
    amountInCents,
    currency,
    signature,
  })
}
