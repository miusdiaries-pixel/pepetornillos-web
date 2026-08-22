import { notFound } from 'next/navigation'
import { connectDB } from '@/lib/db'
import Product from '@/models/Product'
import ProductDetailClient from './ProductDetailClient'

export const dynamic = 'force-dynamic'

async function getProduct(slug) {
  await connectDB()
  const product = await Product.findOne({ slug, active: true }).lean()
  if (!product) return null
  return JSON.parse(JSON.stringify(product))
}

export default async function ProductPage({ params }) {
  const product = await getProduct(params.slug)
  if (!product) notFound()
  return <ProductDetailClient product={product} />
}
