import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import Order from '@/models/Order'

export const dynamic = 'force-dynamic'

export async function GET(req) {
  await connectDB()
  const { searchParams } = new URL(req.url)
  const orderNumber = searchParams.get('numero')?.trim()
  const email = searchParams.get('email')?.trim().toLowerCase()

  if (!orderNumber || !email) {
    return NextResponse.json({ error: 'Ingresa el número de pedido y el correo' }, { status: 400 })
  }

  const order = await Order.findOne({ orderNumber }).lean()
  if (!order || order.customerEmail.toLowerCase() !== email) {
    return NextResponse.json({ error: 'No encontramos un pedido con esos datos' }, { status: 404 })
  }

  return NextResponse.json(order)
}
