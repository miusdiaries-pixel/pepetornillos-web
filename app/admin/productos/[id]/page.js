import { connectDB } from '@/lib/db'
import Product from '@/models/Product'
import ProductForm from '@/components/admin/ProductForm'
import { notFound } from 'next/navigation'

export const dynamic = 'force-dynamic'

export default async function EditarProductoPage({ params }) {
  await connectDB()
  const product = await Product.findById(params.id).lean()
  if (!product) notFound()

  const initial = JSON.parse(JSON.stringify(product))
  initial.images = initial.images?.length ? initial.images : ['']

  return (
    <div>
      <h2 className="mb-6 font-display text-xl font-bold uppercase text-steel-900">Editar producto</h2>
      <ProductForm initial={initial} productId={params.id} />
    </div>
  )
}
