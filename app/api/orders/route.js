import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/authOptions'
import { connectDB } from '@/lib/db'
import Order from '@/models/Order'
import Product from '@/models/Product'
import { sendOrderConfirmation } from '@/lib/mail'
import { customAlphabet } from 'nanoid'

export const dynamic = 'force-dynamic'

const genNumber = customAlphabet('0123456789', 8)

export async function GET(req) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })

  await connectDB()
  const { searchParams } = new URL(req.url)
  const status = searchParams.get('status')
  const filter = status ? { status } : {}
  const orders = await Order.find(filter).sort({ createdAt: -1 }).lean()
  return NextResponse.json(orders)
}

export async function POST(req) {
  await connectDB()
  const body = await req.json()

  const { items, customerName, customerEmail, customerPhone, deliveryMethod, address, paymentMethod, customerDoc } = body

  if (!items || !items.length) {
    return NextResponse.json({ error: 'El carrito está vacío' }, { status: 400 })
  }
  if (!customerName || !customerEmail || !customerPhone) {
    return NextResponse.json({ error: 'Faltan datos del cliente' }, { status: 400 })
  }
  if (deliveryMethod === 'envio' && (!address || !address.line1 || !address.city)) {
    return NextResponse.json({ error: 'Falta la dirección de envío' }, { status: 400 })
  }

  // Revalidar precios y stock contra la base de datos (nunca confiar en el cliente)
  const dbItems = []
  let subtotal = 0
  for (const it of items) {
    const product = await Product.findById(it.productId)
    if (!product || !product.active) {
      return NextResponse.json({ error: `Producto no disponible: ${it.name || it.productId}` }, { status: 400 })
    }
    if (product.stock < it.qty) {
      return NextResponse.json({ error: `Sin stock suficiente de ${product.name}` }, { status: 400 })
    }
    dbItems.push({ productId: product._id.toString(), name: product.name, sku: product.sku, price: product.price, qty: it.qty })
    subtotal += product.price * it.qty
  }

  const shippingCost = deliveryMethod === 'envio' ? (subtotal >= 150000 ? 0 : 12000) : 0
  const total = subtotal + shippingCost

  let orderNumber
  let exists = true
  while (exists) {
    orderNumber = genNumber()
    exists = await Order.findOne({ orderNumber })
  }

  const order = await Order.create({
    orderNumber,
    items: dbItems,
    subtotal,
    shippingCost,
    total,
    customerName,
    customerEmail,
    customerPhone,
    customerDoc: customerDoc || '',
    deliveryMethod,
    address: deliveryMethod === 'envio' ? address : undefined,
    paymentMethod: paymentMethod || 'PSE',
    wompiReference: `PEPE-${orderNumber}-${Date.now()}`,
    statusHistory: [{ status: 'pendiente', note: 'Pedido creado' }],
  })

  // Descontar stock reservado
  for (const it of dbItems) {
    await Product.findByIdAndUpdate(it.productId, { $inc: { stock: -it.qty } })
  }

  sendOrderConfirmation(order).catch(() => {})

  return NextResponse.json(order, { status: 201 })
}
