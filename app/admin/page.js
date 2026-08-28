import { connectDB } from '@/lib/db'
import Product from '@/models/Product'
import Link from 'next/link'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/authOptions'
import { redirect } from 'next/navigation'

export const dynamic = 'force-dynamic'

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions)
  if (!session) redirect('/admin/login')

  await connectDB()
  const [total, active, featured] = await Promise.all([
    Product.countDocuments({}),
    Product.countDocuments({ active: true }),
    Product.countDocuments({ featured: true, active: true }),
  ])

  const cards = [
    { label: 'Publicaciones totales', value: total },
    { label: 'Visibles en la galería', value: active },
    { label: 'Destacadas en el inicio', value: featured },
  ]

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <div key={c.label} className="hex-corner border border-steel-200 bg-white p-5">
            <p className="font-mono text-xs uppercase tracking-widest text-steel-400">{c.label}</p>
            <p className="mt-2 font-display text-3xl font-bold text-steel-900">{c.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/admin/productos/nuevo" className="rounded bg-signal px-5 py-2.5 text-sm font-bold uppercase text-white">
          + Subir foto
        </Link>
        <Link href="/admin/productos" className="rounded border border-steel-300 px-5 py-2.5 text-sm font-bold uppercase text-steel-700">
          Ver galería
        </Link>
        <Link href="/admin/configuracion" className="rounded border border-steel-300 px-5 py-2.5 text-sm font-bold uppercase text-steel-700">
          Foto de perfil
        </Link>
      </div>
    </div>
  )
}
