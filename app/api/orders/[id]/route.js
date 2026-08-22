import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/authOptions'
import { connectDB } from '@/lib/db'
import Order from '@/models/Order'
import { sendShippingUpdate } from '@/lib/mail'

export const dynamic = 'force-dynamic'

export async function GET(req, { params }) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })

  await connectDB()
  const order = await Order.findById(params.id).lean()
  if (!order) return NextResponse.json({ error: 'No encontrado' }, { status: 404 })
  return NextResponse.json(order)
}

export async function PATCH(req, { params }) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })

  await connectDB()
  const body = await req.json()
  const order = await Order.findById(params.id)
  if (!order) return NextResponse.json({ error: 'No encontrado' }, { status: 404 })

  if (body.status && body.status !== order.status) {
    order.status = body.status
    order.statusHistory.push({ status: body.status, note: body.note || '' })
  }
  if (body.trackingNumber !== undefined) order.trackingNumber = body.trackingNumber
  if (body.carrier !== undefined) order.carrier = body.carrier
  if (body.paymentStatus) order.paymentStatus = body.paymentStatus

  await order.save()

  if (body.status) {
    sendShippingUpdate(order).catch(() => {})
  }

  return NextResponse.json(order)
}
