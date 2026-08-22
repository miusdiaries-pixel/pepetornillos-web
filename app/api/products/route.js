import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/authOptions'
import { connectDB } from '@/lib/db'
import Product from '@/models/Product'

export const dynamic = 'force-dynamic'

function slugify(str) {
  return str
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')
}

export async function GET(req) {
  await connectDB()
  const { searchParams } = new URL(req.url)
  const category = searchParams.get('category')
  const q = searchParams.get('q')
  const all = searchParams.get('all')

  const filter = all ? {} : { active: true }
  if (category) filter.category = category
  if (q) filter.name = { $regex: q, $options: 'i' }

  const products = await Product.find(filter).sort({ createdAt: -1 }).lean()
  return NextResponse.json(products)
}

export async function POST(req) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })

  await connectDB()
  const body = await req.json()

  if (!body.name || !body.sku || body.price == null) {
    return NextResponse.json({ error: 'Faltan campos requeridos' }, { status: 400 })
  }

  let baseSlug = slugify(body.name)
  let slug = baseSlug
  let i = 1
  while (await Product.findOne({ slug })) {
    slug = `${baseSlug}-${i++}`
  }

  const product = await Product.create({ ...body, slug })
  return NextResponse.json(product, { status: 201 })
}
