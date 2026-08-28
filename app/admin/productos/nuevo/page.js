import ProductForm from '@/components/admin/ProductForm'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/authOptions'
import { redirect } from 'next/navigation'

export default async function NuevaFotoPage() {
  const session = await getServerSession(authOptions)
  if (!session) redirect('/admin/login')

  return (
    <div>
      <h2 className="mb-6 font-display text-xl font-bold uppercase text-steel-900">Subir foto a la galería</h2>
      <ProductForm />
    </div>
  )
}
