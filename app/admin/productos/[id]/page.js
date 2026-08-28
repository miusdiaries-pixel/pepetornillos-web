import { connectDB } from '@/lib/db'
import Product from '@/models/Product'
import ProductForm from '@/components/admin/ProductForm'
import { notFound } from 'next/navigation'

export const dynamic = 'force-dynamic'

export default async function EditarFotoPage({ params }) {
  await connectDB()
  const product = await Product.findById(params.id).lean()
  if (!product) notFound()

  return (
    <div>
      <h2 className="mb-6 font-display text-xl font-bold uppercase text-steel-900">Editar publicación</h2>
      <ProductForm initial={JSON.parse(JSON.stringify(product))} productId={params.id} />
    </div>
  )
}
