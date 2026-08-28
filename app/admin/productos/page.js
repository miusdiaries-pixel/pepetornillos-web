import Link from 'next/link'
import { connectDB } from '@/lib/db'
import Product from '@/models/Product'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/authOptions'
import { redirect } from 'next/navigation'

export const dynamic = 'force-dynamic'

export default async function AdminProductsPage() {
  const session = await getServerSession(authOptions)
  if (!session) redirect('/admin/login')

  await connectDB()
  const products = await Product.find({}).sort({ createdAt: -1 }).lean()

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-xl font-bold uppercase text-steel-900">Galería ({products.length})</h2>
        <Link href="/admin/productos/nuevo" className="rounded bg-signal px-4 py-2 text-sm font-bold uppercase text-white">
          + Subir foto
        </Link>
      </div>

      {products.length === 0 ? (
        <p className="rounded border border-dashed border-steel-300 bg-white p-8 text-center text-steel-500">
          Aún no has subido fotos. Haz clic en "+ Subir foto" para crear la primera publicación.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <Link key={p._id} href={`/admin/productos/${p._id}`} className="group overflow-hidden rounded-lg border border-steel-200 bg-white hover:border-signal">
              <div className="aspect-square bg-steel-50">
                {p.images?.[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.images[0]} alt={p.name} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-steel-300">Sin foto</div>
                )}
              </div>
              <div className="p-3">
                <p className="truncate text-sm font-bold text-steel-900">{p.name}</p>
                <div className="mt-1 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase text-steel-400">{p.category || 'Sin categoría'}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${p.active ? 'bg-ok/10 text-ok' : 'bg-steel-100 text-steel-500'}`}>
                    {p.active ? 'Visible' : 'Oculto'}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
