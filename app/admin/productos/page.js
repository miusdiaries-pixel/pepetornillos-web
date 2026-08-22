import Link from 'next/link'
import { connectDB } from '@/lib/db'
import Product from '@/models/Product'

export const dynamic = 'force-dynamic'

export default async function AdminProductsPage() {
  await connectDB()
  const products = await Product.find({}).sort({ createdAt: -1 }).lean()

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-xl font-bold uppercase text-steel-900">Productos ({products.length})</h2>
        <Link href="/admin/productos/nuevo" className="rounded bg-signal px-4 py-2 text-sm font-bold uppercase text-white">
          + Nuevo
        </Link>
      </div>

      {products.length === 0 ? (
        <p className="rounded border border-dashed border-steel-300 bg-white p-8 text-center text-steel-500">
          Aún no has agregado productos. Haz clic en "+ Nuevo" para crear el primero.
        </p>
      ) : (
        <div className="overflow-x-auto rounded border border-steel-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-steel-50 text-left text-xs uppercase tracking-wide text-steel-500">
              <tr>
                <th className="px-4 py-3">Producto</th>
                <th className="px-4 py-3">SKU</th>
                <th className="px-4 py-3">Precio</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3">Estado</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-steel-100">
              {products.map((p) => (
                <tr key={p._id}>
                  <td className="px-4 py-3 font-semibold text-steel-900">{p.name}</td>
                  <td className="px-4 py-3 font-mono text-steel-500">{p.sku}</td>
                  <td className="px-4 py-3 font-mono">${p.price.toLocaleString('es-CO')}</td>
                  <td className="px-4 py-3">{p.stock}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${p.active ? 'bg-ok/10 text-ok' : 'bg-steel-100 text-steel-500'}`}>
                      {p.active ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link href={`/admin/productos/${p._id}`} className="font-semibold text-signal hover:underline">Editar</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
