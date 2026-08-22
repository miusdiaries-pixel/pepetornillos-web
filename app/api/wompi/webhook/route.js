import { NextResponse } from 'next/server'
import crypto from 'crypto'
import { connectDB } from '@/lib/db'
import Order from '@/models/Order'
import { sendShippingUpdate } from '@/lib/mail'

export const dynamic = 'force-dynamic'

// Wompi llama esta URL automáticamente cuando el estado de un pago cambia.
// Configúrala en el panel de Wompi como: https://tu-dominio/api/wompi/webhook
export async function POST(req) {
  const body = await req.json()
  const eventsSecret = process.env.WOMPI_EVENTS_SECRET

  try {
    const tx = body?.data?.transaction
    if (!tx) return NextResponse.json({ ok: true })

    if (eventsSecret && body.signature?.checksum) {
      const props = body.signature.properties || []
      const values = props.map((p) => {
        const path = p.split('.')
        let val = body
        for (const key of path) val = val?.[key]
        return val
      })
      const raw = `${values.join('')}${body.timestamp}${eventsSecret}`
      const expected = crypto.createHash('sha256').update(raw).digest('hex')
      if (expected !== body.signature.checksum) {
        return NextResponse.json({ error: 'Firma inválida' }, { status: 400 })
      }
    }

    await connectDB()
    const order = await Order.findOne({ wompiReference: tx.reference })
    if (!order) return NextResponse.json({ ok: true })

    order.wompiTransactionId = tx.id
    const map = { APPROVED: 'aprobado', DECLINED: 'rechazado', VOIDED: 'rechazado', ERROR: 'rechazado' }
    order.paymentStatus = map[tx.status] || 'pendiente'

    if (tx.status === 'APPROVED' && order.status === 'pendiente') {
      order.status = 'preparando'
      order.statusHistory.push({ status: 'preparando', note: 'Pago aprobado por Wompi' })
    }

    await order.save()
    sendShippingUpdate(order).catch(() => {})

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Wompi webhook error', err)
    return NextResponse.json({ ok: true })
  }
}
